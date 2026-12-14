import type {PoolClient} from 'pg';
import {canonicalPayloadHash} from './attendance/domain.js';
import {HttpError} from './errors.js';

// Caller checks live permissions first, using the same transaction.
export async function once<T>(client:PoolClient, actor:string, operationId:string, payload:object, write:()=>Promise<T>):Promise<T> {
  if (!/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/iu.test(operationId)) {
    throw new HttpError(400,'INVALID_ID','Mã thao tác không hợp lệ.');
  }
  const hash=canonicalPayloadHash(payload);
  const claim=await client.query('INSERT INTO operations(id,actor_id,payload_hash) VALUES($1,$2,$3) ON CONFLICT DO NOTHING',[operationId,actor,hash]);
  if (!claim.rowCount) {
    const old=(await client.query('SELECT * FROM operations WHERE id=$1',[operationId])).rows[0];
    if (!old || old.actor_id!==actor || old.payload_hash!==hash || !old.response_json) {
      throw new HttpError(409,'OPERATION_CONFLICT','Mã thao tác đã dùng cho yêu cầu khác.');
    }
    return old.response_json;
  }
  const result=await write();
  await client.query('UPDATE operations SET response_json=$2 WHERE id=$1',[operationId,result]);
  return result;
}
