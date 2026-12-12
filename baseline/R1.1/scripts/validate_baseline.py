from pathlib import Path
import csv,re,hashlib,sys,collections
R=Path(__file__).resolve().parents[1]; errors=[]
def rows(p):
    with (R/p).open(encoding='utf-8-sig',newline='') as f:return list(csv.DictReader(f))
def check(ok,msg):
    if not ok:errors.append(msg)
s=(R/'docs/sources/Build-Lop-Hoc_B0.3_Codex.md').read_text(encoding='utf-8')
allids={}
for prefix,path in [('REQ','docs/REQUIREMENT_REGISTER.csv'),('TC','docs/TEST_REGISTER.csv')]:
    expected=set(re.findall(r'\b'+prefix+r'-[A-Z0-9]+-\d{3}\b',s)); rr=rows(path); ids=[x['id'] for x in rr];allids[prefix]=set(ids)
    check(len(ids)==len(set(ids)) and set(ids)==expected and len(ids)==(93 if prefix=='REQ' else 100),'ID coverage '+prefix)
    for row in rr:
        check((R/row['source']).is_file(),'Missing source '+row['id'])
        check(all(0<int(n)<=len(s.splitlines()) for n in row['lines'].split(',')),'Source line '+row['id'])
        check(any(row['id'] in s.splitlines()[int(n)-1] for n in row['lines'].split(',')),'ID missing at source line '+row['id'])
        if row['id'] in [prefix+'-B02-002',prefix+'-B02-011',prefix+'-B02-015']:
            check(row['status']=='REPLACED_SCOPE' and row['replacement']=='DEC-ONLINE-01','Missing replacement '+row['id'])
        check(bool(row.get('effective_rule' if prefix=='REQ' else 'expected_effective')),'Missing effective text '+row['id'])
        check(bool(row.get('audit_refs')),'Missing audit refs '+row['id'])
        check(row.get('implementation' if prefix=='REQ' else 'result') in ('NOT RUN','NOT VERIFIED'),'Unexpected implementation status '+row['id'])
    print(prefix,len(expected),'source IDs; review columns present')
for row in rows('docs/REQUIREMENT_REGISTER.csv'):
    for tc in re.findall(r'TC-[A-Z0-9]+-\d{3}',row['linked_tc']):check(tc in allids['TC'],'TC link '+tc)
for row in rows('docs/TEST_REGISTER.csv'):
    for req in re.findall(r'REQ-[A-Z0-9]+-\d{3}',row['req']):check(req in allids['REQ'],'REQ link '+req)
f=rows('docs/FEATURE_REGISTRY.csv');fids=[r['module'] for r in f]
check(len(fids)==18 and set(fids)==set('GOV ORG ATT CARD MU TR FEE REC LC STU LEARN DX NT RBAC UI PARENT REPORT ONLINE'.split()),'Feature coverage')
check(all(r['semantic_review'] and r['phase'] for r in f),'Feature review fields')
a=rows('docs/AUDIT_RESOLUTION.csv'); aids=[r['id'] for r in a]; expa={'REVIEW-%03d'%i for i in range(1,44)}
check(len(aids)==43 and set(aids)==expa,'Audit coverage')
check(collections.Counter(r['severity'] for r in a)=={'P0':13,'P1':23,'P2':5,'P3':2},'Audit severity preserved')
check(all(r['action'] and r['remaining'] for r in a),'Audit resolution missing')
for p in ['docs/REQUIREMENT_REGISTER.csv','docs/TEST_REGISTER.csv']:
    for row in rows(p):
        for a_id in re.findall(r'REVIEW-\d{3}',row['audit_refs']):check(a_id in expa,'Audit link '+a_id)
rt=rows('docs/AUDIT_TEST_REGISTER.csv');check(len(rt)==43 and {r['id'] for r in rt}=={'REV-T%02d'%i for i in range(1,44)},'43 REV-T coverage')
check(all(r['effective_expected'] and r['status']=='NOT RUN' for r in rt),'REV-T effective/result')
u=rows('docs/UI_TEST_REGISTER.csv');check(len(u)==12 and len({r['Ca UI'] for r in u})==12,'12 UI tests')
check(all(r['Trạng thái']=='NOT RUN' for r in u),'UI tests status')
print('18 features / 43 audit / 43 REV-T / 12 UI rows checked')
check(set(re.findall(r'OPEN-FEE-\d{2}',s))=={'OPEN-FEE-%02d'%i for i in range(1,11)},'10 OPEN-FEE')
for key in ['B02-002','B02-011','B02-015']:
    check(any(key in x['id'] and 'DEC-ONLINE-01'==x['replacement'] for x in rows('docs/REQUIREMENT_REGISTER.csv')),'Online replacement '+key)
# Check absence of known old positive offline instructions in effective text; not a semantic proof.
for p,col in [('docs/REQUIREMENT_REGISTER.csv','effective_rule'),('docs/TEST_REGISTER.csv','expected_effective'),('docs/AUDIT_TEST_REGISTER.csv','effective_expected')]:
    for row in rows(p):
        t=row[col].lower()
        for banned in ['điểm danh offline bắt buộc','ghi khoản thu tạm offline','giữ hàng đợi nếu storage','hết ttl được xử lý','lượt offline trước giờ đóng nối lại']:
            check(banned not in t,'Stale offline literal '+row['id'])
# Owner 11/12/2026: verify source integrity, bidirectional links, active monetary policy.
# Fingerprints below were computed from the unchanged input FINAL_CANDIDATE ZIP (10/12).
import json
from fractions import Fraction
SOURCE_HASHES = {'docs/sources/Build-Lop-Hoc_B0.3_Codex.md': 'f5d3b5102eb14f4d320735e434570f4bbdb115605d90f81bc7da1a94fb197bd8', 'docs/sources/INDEX_2026-12-07.md': '80d767ef151836071e07c27ee37e3193b060ac151122594c72c4bcb721c22161', 'docs/sources/previous_transfer/ARCHIVE_LOCAL_ONLY/INVENTORY.md': '73cdd0a66450c7559c1009b593c6e107236ac641d8895da2fa6f0bd7d67a4b78', 'docs/sources/previous_transfer/EVIDENCE/APPROVAL_RECOVERY_NOTES.md': 'e5a9880aa3d8c6bfe8a27d36faf5bb2eebc829a991176b51aff7883ccd4ac38a', 'docs/sources/previous_transfer/EVIDENCE/AUDIT_2026-12-10/01_Bao_cao_chu_du_an.md': 'bed8a81adb04dc370d61f631d9e25dcc2f650924998cc46e07e353a0c4ac4c00', 'docs/sources/previous_transfer/EVIDENCE/AUDIT_2026-12-10/02_So_phat_hien.md': '6d68cdc26c2d0be1d72d7d7ea3db751ddc31d35d4d3d8cc8dc2714ea2e688c14', 'docs/sources/previous_transfer/EVIDENCE/AUDIT_2026-12-10/03_Ma_tran_xung_dot.md': '0cb2b669d4b57600f6594b881c6116ac636b5a524693db53dd78eb1dbbce4436', 'docs/sources/previous_transfer/EVIDENCE/AUDIT_2026-12-10/04_Tham_dinh_tai_chinh.md': '40abceca56ed18fd5f19ef3cfcbcfb10780823f0fefcb99d766ce809fb5b3e18', 'docs/sources/previous_transfer/EVIDENCE/AUDIT_2026-12-10/05_Kien_truc_bao_mat_van_hanh.md': '3a3c33d1281626629bcdfb0d928fa0023c1b9fa0c0ac3f7a6b400e9d532993df', 'docs/sources/previous_transfer/EVIDENCE/AUDIT_2026-12-10/06_Nguon_yeu_cau_va_quyet_dinh.md': 'b977202498211c042b266e4715d1cf923139bc6c9067bdcb576d61b76e7e195f', 'docs/sources/previous_transfer/EVIDENCE/AUDIT_2026-12-10/07_UI_UX.md': 'c30ba1302afc1f50b16f63ff05e0ae41fb4e3716b004fe86f2a2afc02756f886', 'docs/sources/previous_transfer/EVIDENCE/AUDIT_2026-12-10/08_Kiem_thu_bo_sung.md': '12b9642f9dd73695a191fbee73479eab65a39a807e954e5bc829db180db436c8', 'docs/sources/previous_transfer/EVIDENCE/AUDIT_2026-12-10/09_De_xuat_sua_tung_file.md': '4a848245aa3ebbf12dd65eacdc46edccf83ba8c1864b18c8e4f42413cf40907f', 'docs/sources/previous_transfer/EVIDENCE/AUDIT_2026-12-10/10_Bang_chung_doc_nguon.md': 'b9b9621aac99e5373e1bca7bbead6991020fbb154f770336303be6eabfd7331b', 'docs/sources/previous_transfer/EVIDENCE/AUDIT_2026-12-10/RTM_100_TC.csv': '8f6356abfa962e58b4fe5abe9b6c31391e5d2e207fd97c1fd33c971f7734c4fe', 'docs/sources/previous_transfer/EVIDENCE/AUDIT_2026-12-10/RTM_12_UI_TC.csv': 'dfc3f555c9694233b436603211bfe92786c0ac59b90046e4a639f88efac7fae4', 'docs/sources/previous_transfer/EVIDENCE/AUDIT_2026-12-10/RTM_93_REQ.csv': 'bae1de78e1f6989521862ec55dd714830eeb218f2654c0c4ee7fcfeca203628a', 'docs/sources/previous_transfer/EVIDENCE/B03_APPROVAL_POINTERS.md': 'ad0c78ece07ad3c0916421af009cfa2f94e2ab035e936782c7e2c6b9f1af635a', 'docs/sources/previous_transfer/EVIDENCE/GITHUB_READ_ONLY_CHECK.md': 'c250a68619df8dfa400c476d98100d98906797837cb59320446f57c8f2f7e597', 'docs/sources/previous_transfer/MISSING_ITEMS.csv': 'b7b769a75ddbfd30d2fc8de15b92c5ad67e9b418fda1e311faf72f0e72b095e4', 'docs/sources/previous_transfer/PROPOSED_OPEN/R4_BASELINE/UPLOAD_GITHUB/docs/design/review-2026-12-10/DESIGN_SYSTEM.md': '4601aa96b68aa098b36e28d96c8188cda32108cc04a7992bb30bb27fe119ee0a', 'docs/sources/previous_transfer/PROPOSED_OPEN/R4_BASELINE/UPLOAD_GITHUB/docs/design/review-2026-12-10/RESPONSIVE_RULES.md': '856bccda700b58aab591837694c0605f36ea93f706d1f652072eea07fcfa9a07', 'docs/sources/previous_transfer/PROPOSED_OPEN/R4_BASELINE/UPLOAD_GITHUB/docs/design/review-2026-12-10/SCREEN_INVENTORY.md': '89d328b70942caacbbacd6e446eea90e5b135651dd50842e05c404244a92d00e', 'docs/sources/previous_transfer/PROPOSED_OPEN/R4_BASELINE/UPLOAD_GITHUB/docs/design/review-2026-12-10/UI_ACCEPTANCE_TESTS.md': '8b5b2725d6fde6ad563d4128c57760884a627a137d56ba46c5c502e2dcd59d35', 'docs/sources/previous_transfer/PROPOSED_OPEN/R4_BASELINE/UPLOAD_GITHUB/docs/design/review-2026-12-10/UI_PROTOTYPE.html': 'e757a7208c952255965eb9cda8268cc9487fcd3291d46f288fce623d45999152', 'docs/sources/previous_transfer/PROPOSED_OPEN/R4_BASELINE/UPLOAD_GITHUB/docs/design/review-2026-12-10/UI_UX_MASTER_SPEC.md': '33039b8132723a397b952a1082adf56aaa0852ea81fa8eda4212e1960371dbea', 'docs/sources/previous_transfer/PROPOSED_OPEN/R4_BASELINE/UPLOAD_GITHUB/docs/handoff/2026-12-10/02_SOURCE_AND_DECISIONS.md': 'bfb2cff022ba12af88f85a74122d9f6eb1c7bc6d545a18bfa9ff53c24babd996', 'docs/sources/previous_transfer/PROPOSED_OPEN/R4_BASELINE/UPLOAD_GITHUB/docs/handoff/2026-12-10/06_OPEN_ITEMS.md': '11851a9538746563a643ecf77b71bcbf0f73c7c7db7d341a600afb6de5ab9c70', 'docs/sources/previous_transfer/PROPOSED_OPEN/R4_BASELINE/UPLOAD_GITHUB/docs/technical/review-2026-12-10/ARCHITECTURE_REVIEW.md': '2f72f29eedb960a3d33989676f291dc981a85744fbb245ce9623db6a7b655792', 'docs/sources/previous_transfer/PROPOSED_OPEN/R4_BASELINE/UPLOAD_GITHUB/docs/technical/review-2026-12-10/DATA_MODEL_REVIEW.md': 'c84886c0acb6ccca88a939a46102c7bef6ca5de5035a2acd793bff7b9dfd89a2', 'docs/sources/previous_transfer/PROPOSED_OPEN/R4_BASELINE/UPLOAD_GITHUB/docs/technical/review-2026-12-10/FINANCE_INVARIANTS_REVIEW.md': '235fde9bd291ce0b91d95dc741f58281c479a75b17555794a01d0fbddc0821f1', 'docs/sources/previous_transfer/PROPOSED_OPEN/R4_BASELINE/UPLOAD_GITHUB/docs/technical/review-2026-12-10/OFFLINE_SECURITY_REVIEW.md': '25b3a291c51e8eb1cd3409a941f9c5a4b5580dccba1c85fe78f958b1cce9607c'}
ORIGINAL_FIELDS = [('docs/REQUIREMENT_REGISTER.csv', 'id', ['source', 'lines', 'original_rule_or_pointer', 'review_gap_original'], 'b2fc90e26bf0df66c190d7ca4ac9b1e8babe2dc9250f37f86119ea9eba22fa6f'), ('docs/TEST_REGISTER.csv', 'id', ['source', 'lines', 'req', 'given_original', 'when_original', 'expected_original', 'gap_original'], '20550bd828abeff522eb8388db70f5b823e9d76d3209a5685d9a9e4397245282'), ('docs/AUDIT_TEST_REGISTER.csv', 'id', ['review', 'original_given', 'original_expected'], '971395912d942f363e88c8936b52cc4a67141360d529ae7d849e153cf5277f4a'), ('docs/AUDIT_RESOLUTION.csv', 'id', ['severity', 'original_status', 'source'], '4b92a93bc925c0352aff621106be239c170febbaee97f2c533009e1cbcdaa936'), ('docs/UI_TEST_REGISTER.csv', 'Ca UI', ['Dòng nguồn', 'Nguồn ghi trong UI TC', 'Tiêu chí nguyên văn', 'REQ đã đối chiếu', 'REVIEW', 'Ca bổ sung', 'Trạng thái'], '81fc57b3b0594f06b577e9be7e7f7cf34edb77bb1313b23a02b5307068c6a30c'), ('docs/FEATURE_REGISTRY.csv', 'module', ['name'], '37dc369398138b6a358047f225d45ccacad49de5aba44dfc0f790b83a271a362')]
for name,h in SOURCE_HASHES.items():
    p=R/name
    check(p.is_file() and hashlib.sha256(p.read_bytes()).hexdigest()==h,'Historical byte changed '+name)
for name,key,cols,h in ORIGINAL_FIELDS:
    rr=rows(name)
    payload=json.dumps([[r[key]]+[r[c] for c in cols] for r in sorted(rr,key=lambda x:x[key])],ensure_ascii=False,separators=(',',':')).encode()
    check(hashlib.sha256(payload).hexdigest()==h,'Original fields changed '+name)
print('Historical source hashes',len(SOURCE_HASHES),'and original-field fingerprints',len(ORIGINAL_FIELDS),'checked')
req={x['id']:x for x in rows('docs/REQUIREMENT_REGISTER.csv')}
tc={x['id']:x for x in rows('docs/TEST_REGISTER.csv')}
rev={x['id']:x for x in rt}; audit={x['id']:x for x in a}
links=0
for k,v in req.items():
    for target in re.findall(r'TC-[A-Z0-9]+-\d{3}',v['linked_tc']):
        check(target in tc and k in re.findall(r'REQ-[A-Z0-9]+-\d{3}',tc[target]['req']),'Reciprocal REQ→TC '+k+' '+target);links+=1
for k,v in tc.items():
    for target in re.findall(r'REQ-[A-Z0-9]+-\d{3}',v['req']):
        check(target in req and k in re.findall(r'TC-[A-Z0-9]+-\d{3}',req[target]['linked_tc']),'Reciprocal TC→REQ '+k+' '+target);links+=1
for k,v in audit.items():
    target=v['test'];check(target in rev and rev[target]['review']==k,'Audit→REV link '+k+' '+target)
    source,_,fragment=v['source'].partition('#');p=R/source
    check(p.is_file() and fragment==k and re.search(r'^## '+re.escape(k)+r'\b',p.read_text(encoding='utf-8'),re.M) is not None,'Audit source anchor '+k)
for k,v in rev.items():check(v['review'] in audit and audit[v['review']]['test']==k,'REV→Audit '+k)
for v in u:
    for k in re.findall(r'REQ-[A-Z0-9]+-\d{3}',v['REQ đã đối chiếu']):check(k in req,'UI→REQ '+v['Ca UI']+' '+k)
    for k in re.findall(r'REVIEW-\d{3}',v['REVIEW']):check(k in audit,'UI→Audit '+v['Ca UI']+' '+k)
    for k in re.findall(r'\bT(\d{2})\b',v['Ca bổ sung']):check('REV-T'+k in rev,'UI→REV '+v['Ca UI']+' '+k)
for row in f:
    for k in re.findall(r'REQ-[A-Z0-9]+-\d{3}',row['refs']):check(k in req,'Feature→REQ '+row['module']+' '+k)
ui_text=(R/'docs/UI_UX_SPEC.md').read_text(encoding='utf-8')
uirs=re.findall(r'^\| (UIR-\d{2})\b',ui_text,re.M)
check(len(uirs)==24 and set(uirs)=={'UIR-%02d'%i for i in range(1,25)},'24 UIR preserved')
road=(R/'docs/BUILD_AND_TEST.md').read_text(encoding='utf-8');matrix=road.split('### Ma trận liên kết đầy đủ ID của thay đổi 11/12')[1]
fin_cases=set(re.findall(r'^\| (TC-FIN-[A-Z]+-\d{2}) \|',road,re.M))
for pattern,allowed in [(r'REQ-[A-Z0-9]+-\d{3}',set(req)),(r'TC-[A-Z0-9]+-\d{3}',set(tc)),(r'TC-FIN-[A-Z]+-\d{2}',fin_cases),(r'REV-T\d{2}',set(rev)),(r'UIR-\d{2}',set(uirs))]:
    for k in re.findall(pattern,matrix):check(k in allowed,'Financial trace matrix unresolved '+k)
print('Bidirectional REQ/TC links',links,'(both directions); 43 audit↔REV; 12 UI rows; 24 UIR; financial trace matrix checked')
# Positive assertions for approved rules; reject known obsolete directives only in effective fields.
for k,need in {'TC-LC-001':['62.500đ'],'TC-LC-002':['62.500đ'],'TC-LC-009':['187.500đ'],'TC-B02-014':['660.000đ/12','650.000đ/12','chặn'],'TC-ORG-004':['600.000đ','11','chặn']}.items():
    for token in need:check(token in tc[k]['expected_effective'],'Missing effective token '+k+' '+token)
for k,need in {'REV-T10':['62.500đ'],'REV-T12':['650.000đ/12','660.000đ/12','600.000đ/11','chặn'],'REV-T14':['187.500'],'REV-T40':['62.500đ','OPEN-FEE-07'],'REV-T41':['62.500','187.500','650.000','600.000/11']}.items():
    for token in need:check(token in rev[k]['effective_expected'],'Missing effective token '+k+' '+token)
for k in ['REQ-LC-001','REQ-LC-002','REQ-LC-006']:
    check('không làm tròn' in req[k]['effective_rule'].lower(),'EXACT requirement '+k)
check(audit['REVIEW-012']['resolution_status']=='DOC_FIXED' and audit['REVIEW-012']['application_result']=='NOT RUN','REVIEW-012 policy vs execution status')
check(audit['REVIEW-040']['resolution_status']=='OPEN_OWNER' and '62.500đ' in audit['REVIEW-040']['action'],'REVIEW-040 OPEN and amount')
phrase='TC-LC-009 giữ 187.500→188.000đ ở cả hai bản'
check(phrase in audit['REVIEW-039']['action'],'REVIEW-039 historical pointer')
source=(R/audit['REVIEW-039']['source'].split('#')[0]).read_text(encoding='utf-8');check(phrase in source,'REVIEW-039 original historical sentence')
owner=(R/'docs/OWNER_DECISIONS.md').read_text(encoding='utf-8')
check('ĐÃ CHỐT A riêng miền tiền nguyên đồng' in owner and 'O-04 tổng thể vẫn OPEN' in owner,'O-04 partial decision')
check('OPEN-FEE-07' in owner and '62.500đ' in owner and 'OPEN' in owner,'OPEN-FEE-07 preserved')
for p,col in [('docs/REQUIREMENT_REGISTER.csv','effective_rule'),('docs/TEST_REGISTER.csv','expected_effective'),('docs/AUDIT_TEST_REGISTER.csv','effective_expected'),('docs/AUDIT_TEST_REGISTER.csv','effective_given')]:
    for row in rows(p):
        text=row[col]
        # The former 650k and fractional value may appear deliberately as a rejected fixture.
        for pattern in [r'\bADJUSTED\b',r'\bfloor\s*\(',r'(?<![\d.])63\.000(?!\d)',r'(?<![\d.])188\.000(?!\d)',r'(?<!\d)(?:63|188|88|38|28)k\b',r'(?<![\d.])38\.000(?!\d)',r'(?<![\d.])28\.000(?!\d)']:
            check(not re.search(pattern,text,re.I),'Stale effective money literal '+row['id']+' '+pattern)
# Selected active files must not contain positive legacy formulas or stale fixtures.
for name in ['docs/MASTER_SPEC.md','docs/CORE_DESIGN.md','docs/OWNER_DECISIONS.md','docs/BUILD_AND_TEST.md','docs/UI_UX_SPEC.md','docs/UIR-14_WIREFRAME.html','CODEX_TASK.md','docs/COLD_START.md']:
    text=(R/name).read_text(encoding='utf-8')
    check(not re.search(r'\bADJUSTED\b|\bfloor\s*\(|(?<![\d.])(?:63|188|38|28)\.000(?!\d)|(?<!\d)(?:63|188|88|38|28)k\b',text,re.I),'Legacy money directive '+name)
# Arithmetic/document fixtures only. Never call these app tests or test real payments.
def guard(f,s):return type(f) is int and type(s) is int and f>=0 and s>0 and f%s==0
cases=[
 ('500000/8',Fraction(500000,8),62500),('600000/12',Fraction(600000,12),50000),('660000/12',Fraction(660000,12),55000),
 ('450000/9*2',Fraction(450000,9)*2,100000),('312500/5*3',Fraction(312500,5)*3,187500),('500000/8*3 withdrawal',Fraction(500000,8)*3,187500),
 ('600000*10/12',Fraction(600000*10,12),500000),('500000*5/8',Fraction(500000*5,8),312500),('600000*9/12',Fraction(600000*9,12),450000),
 ('H-K, R=0',187500-100000,87500),('H-K-R',187500-100000-50000,37500),('mutated U shortage',187500-100000-50000-10000,27500),
 ('TC-B02-026 conditional arithmetic',600000-200000-150000,250000),
 ('guard 500000/8',guard(500000,8),True),('guard 600000/12',guard(600000,12),True),('guard 660000/12',guard(660000,12),True),('guard 650000/12',guard(650000,12),False),('guard changed 600000/11',guard(600000,11),False),('guard denominator zero',guard(600000,0),False),('guard unknown denominator',guard(600000,None),False),
 ('sub-VND refund blocked',Fraction(600000,11).denominator==1,False),('sub-VND hypothetical exact 650000*11/12',Fraction(650000*11,12),Fraction(1787500,3)),('guard result exact integer',Fraction(312500,5).denominator==1,True),
]
for label,actual,expected in cases:
    check(actual==expected,'Arithmetic '+label)
    print('DOC FIXTURE',label,'actual=',actual,'expected=',expected,'OK' if actual==expected else 'FAIL')
print('Arithmetic/guard documentation fixtures',sum(x[1]==x[2] for x in cases),'/',len(cases),'; NOT software tests')


# S0/S1: restored PARTIAL refs and exact coverage
restored_required = {'GOV': ['REQ-B02-001', 'REQ-B02-003'], 'ORG': ['REQ-B02-010', 'REQ-B02-021', 'REQ-B02-022', 'REQ-B02-025'], 'MU': ['REQ-B02-016', 'REQ-B02-022'], 'TR': ['REQ-B02-018', 'REQ-B02-020'], 'FEE': ['REQ-B02-005', 'REQ-B02-006', 'REQ-B02-009', 'REQ-B02-011', 'REQ-B02-012', 'REQ-B02-013', 'REQ-B02-026'], 'REC': ['REQ-B02-009', 'REQ-B02-011', 'REQ-B02-012'], 'LC': ['REQ-B02-006', 'REQ-B02-019'], 'STU': ['REQ-B02-017', 'REQ-B02-019', 'REQ-B02-020'], 'RBAC': ['REQ-B02-004'], 'REPORT': ['REQ-B02-023', 'REQ-B02-024', 'REQ-B02-025', 'REQ-B02-026'], 'ONLINE': ['REQ-B02-002', 'REQ-B02-011', 'REQ-B02-015']}
covered=set()
for row in f:
    refs=set(row['refs'].split(','))
    check(set(restored_required.get(row['module'],[]))<=refs,'Missing restored PARTIAL refs '+row['module'])
    for ref in refs:
        if ref.startswith('REQ-'):
            matches={k for k in req if k==ref or k.startswith(ref+'-')}
            check(bool(matches),'Unresolved feature prefix '+ref); covered.update(matches)
check(covered==set(req),'Feature coverage missing '+str(set(req)-covered))
print('Feature refs restored',len(restored_required),'groups /',sum(map(len,restored_required.values())),'links; coverage',len(covered),'/93')
for key in ['O-01','O-02','O-07']:
    check('| '+key+' | APPROVED B' in owner,'Owner approval '+key)
task=(R/'CODEX_TASK_S0_S1.md').read_text(encoding='utf-8')
for pattern,allowed in [(r'REQ-[A-Z0-9]+-\d{3}',set(req)),(r'TC-[A-Z0-9]+-\d{3}',set(tc))]:
    for k in re.findall(pattern,task):check(k in allowed,'Task unresolved '+k)
check('OPEN_OWNER_SCOPE_S0_S1' in task,'Scoped gate missing')

# R1: immutable reviewed active snapshot. Updating MANIFEST alone cannot authorize changed content.
# These pins protect this exact reviewed revision; they are not semantic proof.
ACTIVE_SNAPSHOT_HASHES = {'AGENTS.md': 'cc30b08e42b2815f2f2253220a8651fd95ab1ccf9738014de3076c26b7a0651a', 'CODEX_TASK.md': '09483e16aa69aed82e9e81495c22fde992b04ea7aaf69f6766252894a18d6624', 'CODEX_TASK_S0_S1.md': '86772e016ed20a0c7f0422befd03f0f2569b83f0a2bbf9e8b0114ec16a7e796d', 'README.md': '1779615883113ba20a9d0e625cd49564ea0abb4e22bea76eb652468ae40718a8', 'docs/AUDIT_RESOLUTION.csv': '642841bba536b9e4ada5da2145e7ced4944706ad48f2d40c9fa624fbd2287c0b', 'docs/AUDIT_TEST_REGISTER.csv': '9b23cc2b6c447db154af11c99ef8db4273c60f702fc8ea6bf5f2b106c00d65ea', 'docs/BUILD_AND_TEST.md': '2aa8f132535f0c22cb5fbf3bd9bf33326fb5121f6ece22b22a8c00b2fde7a7e4', 'docs/COLD_START.md': 'b8340d0c8349ea8d029820408dc97aaddaee1ac721cbe2c0d784e1a6a84b0c6a', 'docs/CORE_DESIGN.md': '06759fb0691fcb62428c1c699c7b0cc0163ea09fecc6da52cca80f9f178c9e0c', 'docs/DECISION_REGISTER.md': 'fbfbb34facd163badf086bae0e384a8c1eb7ba07e3d3f0105515c555a759db42', 'docs/DEPLOYMENT.md': '53a3c2c96c4d03e6b8128c23ca15a6990e39ed47948698631c1591ed255358bb', 'docs/FEATURE_REGISTRY.csv': '2de0e12e2fc1910cf5109248cf03863720826aa405a6044f99effbbd2c4f3005', 'docs/MASTER_SPEC.md': '1f51dfa05a874a8e392a7c521e4fbd0babc59bac93eb6e0233eacb0f72265853', 'docs/OWNER_DECISIONS.md': '006c83021ca191da708286b0241b4ec68344a7684b3bab9309ec6501a25041de', 'docs/OWNER_REVIEW_UPDATE_2026-12-11.md': '2cc4c5f97cd71dbfed2a9c77e5e7281cf109b23c834de6413b9342d67b5f9239', 'docs/REQUIREMENT_REGISTER.csv': 'cc1d00198ae0d67534253ade87f5c198f6b2a52357cfb3bde2432b286d81b139', 'docs/REVIEW_RESULT.md': 'c87516327a8ed4d7577626395b3f23c83c4be0da34d3ee5659d6f1abce59340a', 'docs/SOURCE_GAPS.md': '68812a94a69d97971c6d28daf60ec528b517bba76e89657d58dd63ef2c57e749', 'docs/TEST_REGISTER.csv': 'f85de230d72b48866dcd773878b242a52c15d19b3d4a052bbdcad0f23f345e53', 'docs/UIR-14_WIREFRAME.html': '5bf7ff29233b0bf6092ea8ed52cb0fc67cd79d133b38c56b67d69f8072de02fd', 'docs/UI_TEST_REGISTER.csv': '0c9509023d0bf6166399ff20539cc38baa09e2d0860c24c94c4e7e1bb9f4f324', 'docs/UI_UX_SPEC.md': '77384bdc8210d0314381ba05cc4cbb26f4479421de75df524fe1b9b8a553ec31'}
for name,h in ACTIVE_SNAPSHOT_HASHES.items():
    p=R/name
    check(p.is_file() and hashlib.sha256(p.read_bytes()).hexdigest()==h,'Active content changed without reviewed revision '+name)
print('Active snapshot fingerprints',len(ACTIVE_SNAPSHOT_HASHES),'checked; not a semantic proof')
# Explicit scope and effective setup cross-checks; original phase is roadmap only.
TASK_CORE = ['REQ-ATT-001', 'REQ-ATT-002', 'REQ-ATT-003', 'REQ-ATT-004', 'REQ-ATT-005', 'REQ-ATT-006', 'REQ-ATT-007', 'REQ-ATT-008', 'REQ-ATT-009', 'REQ-B02-001', 'REQ-B02-002', 'REQ-B02-003', 'REQ-B02-004', 'REQ-B02-015', 'REQ-CARD-001', 'REQ-CARD-002', 'REQ-GOV-001', 'REQ-GOV-002', 'REQ-GOV-003', 'REQ-GOV-004', 'REQ-ORG-001', 'REQ-RBAC-001', 'REQ-RBAC-002', 'REQ-RBAC-003', 'REQ-STU-001', 'REQ-STU-002', 'REQ-STU-003', 'REQ-UI-001']
TASK_FIXTURE_NOTES = ['REQ-B02-010', 'REQ-B02-021', 'REQ-B02-022', 'REQ-ORG-002', 'REQ-ORG-003', 'REQ-ORG-004', 'REQ-ORG-005', 'REQ-STU-004', 'REQ-STU-005', 'REQ-STU-006', 'REQ-STU-007']
core,sep,notes=task.partition('## 5. Làm rõ phase')
core_pairs=re.findall(r'^\| (REQ-[A-Z0-9]+-\d{3}) \| (TC-[A-Z0-9]+-\d{3}) \|',core,re.M)
check(len(core_pairs)==28 and {k for k,t in core_pairs}==set(TASK_CORE),'S0/S1 task core scope changed')
extra_pairs=re.findall(r'^\| (REQ-[A-Z0-9]+-\d{3}) \| (TC-[A-Z0-9]+-\d{3}) \|',notes,re.M)
check(bool(sep) and len(extra_pairs)==11 and {k for k,t in extra_pairs}==set(TASK_FIXTURE_NOTES),'S0/S1 fixture boundary changed')
for k,t in core_pairs+extra_pairs:
    check(k in req and t in tc and t in re.findall(r'TC-[A-Z0-9]+-\d{3}',req[k]['linked_tc']),'S0/S1 task pair '+k+' '+t)
for path in ['docs/FEATURE_REGISTRY.csv','docs/REQUIREMENT_REGISTER.csv','docs/TEST_REGISTER.csv','docs/AUDIT_TEST_REGISTER.csv','docs/UI_TEST_REGISTER.csv']:
    for row in rows(path):check(bool(row.get('s0_s1_scope')),'Missing execution scope '+path)
for row in tc.values():
    check(bool(row.get('given_effective')) and bool(row.get('when_effective')),'Missing effective setup '+row['id'])
    for pattern in ('điểm danh offline bắt buộc','ghi khoản thu tạm offline','lượt hợp lệ đã ghi offline'):
        check(pattern not in (row['given_effective']+' '+row['when_effective']).lower(),'Stale effective setup '+row['id'])
for k in ['TC-B02-002','TC-B02-011','TC-B02-015']:
    check(tc[k]['when_effective']!=tc[k]['when_original'],'Online setup not reconciled '+k)
for k in ['REQ-B02-002','REQ-B02-011','REQ-B02-015']:
    t=req[k]['effective_rule'].lower()
    check(not re.search(r'persist attendance on the device|upload later|allow offline writes|cho phép ghi điểm danh offline',t),'Positive offline directive '+k)
for k in ['REQ-LC-001','REQ-LC-002','REQ-LC-006']:
    check(not re.search(r'round every official refund|round .*nearest thousand|cho phép làm tròn',req[k]['effective_rule'],re.I),'Positive rounding directive '+k)
check('H=K+R+U' in tc['TC-LC-011']['expected_effective'] and 'không chỉ ≤' in tc['TC-LC-011']['expected_effective'],'Stable entitlement equality')
check(not re.search(r'implement S6 parent portal|deploy production without Owner approval',task,re.I),'Unauthorized task scope directive')
check(not re.search(r'allow attendance writes by unauthenticated|cho phép điểm danh không cần xác thực',ui_text,re.I),'Unauthenticated attendance directive')
check('4+ dùng ID ổn định' in rev['REV-T33']['effective_expected'],'O-02 effective duplicate marks')
for k,vv in audit.items():
    check(vv['remaining']==rev[vv['test']]['condition'],'Audit remaining vs REV condition '+k) if k in ['REVIEW-001', 'REVIEW-002', 'REVIEW-003', 'REVIEW-006', 'REVIEW-021', 'REVIEW-023', 'REVIEW-027', 'REVIEW-033', 'REVIEW-034', 'REVIEW-035', 'REVIEW-038'] else None
print('R1 scope: 28 core pairs, 11 fixture/deferred notes; 100 effective setups; selected policy checks')
# R1.1: explicit scoped branch contract, separate from the full-scope test.
BRANCHES_R11 = {'TC-RBAC-001': ('S0/S1: các tài khoản giả riêng theo B02-004, hai admin, hỗ trợ với quyền test được cấp và tài nguyên giả của lát; không có nghiệp vụ tiền/PH.', 'Kiểm ma trận quyền thực tế của lát qua UI và API server, tài khoản có/không quyền, phạm vi tài nguyên, đổi/thu hồi quyền, logout.', 'Hai admin ngang quyền trong lát; chỉ thao tác được cấp đúng tài nguyên; direct API trái quyền bị từ chối; logout/revoke có hiệu lực. Nhánh ngoài lát NOT RUN/BLOCKED; không cấp quyền thật.'), 'TC-B02-004': ('S0: tài khoản giả riêng Owner/vợ/mẹ vợ/hỗ trợ, cấu hình quyền giả theo quyết định O-07 B; tài nguyên S0/S1.', 'Đăng nhập từng account; kiểm tạo nhân viên và cấu hình quyền trong phạm vi được cấp; thử direct API và quyền chưa cấp. Chỉ đối chiếu quyền tài chính gốc ở hồ sơ, không gọi nghiệp vụ tiền.', 'Hai admin ngang quyền, actor riêng, kiểm quyền server; quyền chưa cấp bị từ chối. Bảo toàn quyền gốc mẹ vợ trong hồ sơ, không tự cấp thêm hoặc làm endpoint sửa thu/doanh thu/học bù. Toàn ca ngoài nhánh S0/S1 NOT RUN/BLOCKED.'), 'TC-RBAC-002': ('S0: tài khoản hỗ trợ giả có một quyền test đã cấp trong lát, tài nguyên giả đúng scope và ngoài scope; phiên đang hoạt động.', 'Gọi trực tiếp API/tầng kiểm quyền server thật của S0/S1 đối với tài nguyên giả có/không quyền; thử sai scope và thu hồi quyền giữa phiên, thử lại. Không triển khai hoặc gọi luồng chuyển nhóm/học bù.', 'Chỉ cho hành động test đã cấp đúng scope; quyền thiếu/sai scope/đã thu hồi bị từ chối ở server, không thay đổi dữ liệu. Chuyển nhóm/học bù toàn ca giữ NOT RUN/BLOCKED đến S2.'), 'TC-RBAC-003': ('S0: tài khoản giả và policy kiểm quyền server của lát; dùng action/resource test-only để kiểm tách quyền quản trị/duyệt/chi/điểm, không tạo giao dịch tiền hoặc điểm.', 'Kiểm trực tiếp tầng phân quyền server thật: quyền một hành động không suy ra quyền hành động khác, quyền chưa cấp deny; chỉ dùng fixture/policy test, không chạy duyệt/chi/điểm/mở khóa kỳ.', 'Quyền tách biệt, mặc định từ chối action chưa cấp; không cấp quyền tiền/điểm hoặc ghi giao dịch. Không coi kiểm policy test là nghiệm thu khóa kỳ, duyệt/chi/điểm; toàn ca giữ NOT RUN/BLOCKED cho lát phụ thuộc.'), 'TC-STU-003': ('S1: hai người giả khác nhau cùng họ tên; một hồ sơ đã có ID ổn định, ca 9A được cấp.', 'Đăng ký nhanh người mới trùng tên có cảnh báo; xác nhận đây là người khác, tìm theo tên/ID và tải lại; đối chiếu hai hồ sơ. Không thực hiện quay lại/tạo đợt mới của HS nghỉ.', 'Cảnh báo trùng, không tự gộp/ghi đè; hai người khác nhau giữ ID riêng ổn định và hồ sơ cũ không đổi. Quay lại/tạo đợt S2, toàn ca NOT RUN/BLOCKED nếu chưa chạy.'), 'TC-CARD-002': ('S1: 4 bộ fixture 0/2/3/4+ người trùng họ tên, có người tên duy nhất, ID riêng ổn định; thêm trường hợp trùng ngoài nhóm/tab để đối chiếu lọc.', 'Kiểm danh sách/tab, tìm tên/mã và quét trong phạm vi S1; tải lại và quét lặp. Đối chiếu hình, màu, chữ và ID; không in thẻ hoặc thay nhóm.', 'Người không trùng không marker; 01 tròn #0055C7, 02 vuông #7825B5, 03 lục giác #665019, chữ trắng. 4+ dùng ID ổn định theo O-02 B, không ký hiệu 04; không gộp hồ sơ, lọc đúng nhóm/tab, không tăng lượt khi quét lặp. In thẻ/đổi nhóm ngoài lát; không PASS toàn ca nếu còn nhánh chưa chạy.')}
for k,row in tc.items():
    vals=tuple(row.get(c,'') for c in ('given_s0_s1','when_s0_s1','expected_s0_s1'))
    check(vals==BRANCHES_R11.get(k,('','','')), 'R1.1 scoped branch contract '+k)
    if k in BRANCHES_R11:
        check(all(vals) and 'nhánh S0/S1 riêng' in row['s0_s1_scope'], 'R1.1 scope note '+k)
check('0/2/3/4+' in tc['TC-CARD-002']['given_effective'], 'R1.1 CARD fixture 0/2/3/4+')
for phrase in ('#0055C7', '#7825B5', '#665019', 'không ký hiệu 04'):
    check(phrase in tc['TC-CARD-002']['expected_effective'], 'R1.1 CARD fixture '+phrase)
for file in ('README.md','AGENTS.md','CODEX_TASK_S0_S1.md','docs/BUILD_AND_TEST.md'):
    check(all(c in (R/file).read_text(encoding='utf-8') for c in ('given_s0_s1','when_s0_s1','expected_s0_s1')), 'R1.1 branch precedence '+file)
check('## Kết luận và bước tiếp theo ngày 10/12/2026 (LỊCH SỬ' in (R/'docs/REVIEW_RESULT.md').read_text(encoding='utf-8'), 'R1.1 historical gate label')
print('R1.1: six explicit scoped branch contracts, CARD fixtures, branch precedence and historical gate label')

# Manifest validates path safety, size and hash, no symlinks; preserve exact standalone package coverage.
for r in rows('MANIFEST.csv'):
    rel=Path(r['path']);p=R/rel
    safe=not rel.is_absolute() and '..' not in rel.parts and p.resolve().is_relative_to(R) and not p.is_symlink()
    check(safe,'Unsafe manifest path '+r['path'])
    if not safe:continue
    check(p.is_file() and hashlib.sha256(p.read_bytes()).hexdigest()==r['sha256'],'Hash '+r['path'])
    check(p.is_file() and r['bytes'].isdigit() and p.stat().st_size==int(r['bytes']),'Size '+r['path'])
actual={p.relative_to(R).as_posix() for p in R.rglob('*') if p.is_file()}-{'MANIFEST.csv'}
manifest=rows('MANIFEST.csv');check(len(manifest)==len(actual) and actual=={r['path'] for r in manifest},'Manifest file coverage')
print('Manifest entries',len(manifest))
for e in errors:print('FAIL',e)
print('PASS structural and traceability checks only' if not errors else 'FAIL')
print('Independent semantic audit / Cold Start / software tests: NOT RUN; Owner approved design scope S0/S1; GATE-G1 OPEN_OWNER_SCOPE_S0_S1; preflight required; SEC NOT VERIFIED')
sys.exit(bool(errors))
