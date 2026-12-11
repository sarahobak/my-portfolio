# 이미지 출처

모든 사진은 [Unsplash](https://unsplash.com)에서 가져왔고, 각 사진 페이지에서 **Unsplash License**(무료, 상업적 이용 가능, 출처 표기 의무 없음)임을 확인했어요. Unsplash+(유료) 사진은 쓰지 않았어요.
라이선스 전문: https://unsplash.com/license

이미지 생성 도구를 쓸 수 없어서 Unsplash 사진으로 대신했어요. 사진 속 물건은 분위기를 보여 주는 예시이고, 추천 선물과 똑같은 실제 상품은 아니에요.

| 파일 | 용도 | 사진 | 작가 |
| --- | --- | --- | --- |
| banner-gift-box.jpg (16:9) | 메인 배너 | https://unsplash.com/photos/ZLTlHeKbh04 | Ekaterina Shevchenko |
| default.jpg (1:1) | 이미지를 못 불러올 때 대신 보이는 기본 이미지 | 위와 같은 사진 | Ekaterina Shevchenko |
| candle.jpg | 향초 | https://unsplash.com/photos/q1NCOVSalOc | Ioann-Mark Kuznietsov |
| beauty.jpg | 뷰티·핸드크림 | https://unsplash.com/photos/SD4f7jBzWfE | Diana Polekhina |
| coffee.jpg | 커피·머그컵 | https://unsplash.com/photos/2dDJdOlA3CY | Nong |
| flowers.jpg | 꽃다발 | https://unsplash.com/photos/yXep6PC-qfo | Anita Austvika |
| stationery.jpg | 문구·노트·펜 | https://unsplash.com/photos/60-_Ta1Fcyk | Ella Deane |
| dessert.jpg | 디저트·초콜릿 | https://unsplash.com/photos/SAlVV13XgTo | Jessica Johnston |
| jewelry.jpg | 주얼리·액세서리 | https://unsplash.com/photos/oWFPDjxuyUM | Daihana Monares |
| home-decor.jpg | 집들이·홈 데코 | https://unsplash.com/photos/RjbO7qlC670 | James Trenda |
| plush.jpg | 인형·캐릭터 선물 | https://unsplash.com/photos/nRGiAlIjfgA | Davide Carpani |
| hero-still-life.jpg (4:5) | GIFTÉ 메인 사진 (세라믹 컵·책·향초) | https://unsplash.com/photos/xrgUCDahao4 | Jocelyn Morales |
| default-neutral.jpg (1:1) | GIFTÉ 버전의 기본 이미지 (위 사진을 1:1로 자름) | 위와 같은 사진 | Jocelyn Morales |
| birthday-cake.jpg | 생일 카테고리 | https://unsplash.com/photos/ajMlo3HQvtU | Stocker LL |

GIFTÉ 리뉴얼 뒤로는 `banner-gift-box.jpg`, `default.jpg`(분홍 리본 상자)를 화면에서 쓰지 않아요. 파일은 지우지 않고 남겨 뒀어요.

크기: 상품·카테고리용 800×800(1:1), 배너 1600×900(16:9). Unsplash 이미지 서버에서 잘라 받았어요.

---

## 카테고리 이미지 (03 카테고리 슬라이드) · `images/category/`

모두 각 사진 페이지에서 **Unsplash License**(무료)임을 확인했어요.

| 파일 | 카테고리 | 원본 사진 | 작가 |
| --- | --- | --- | --- |
| occ-birthday.jpg | 생일 | https://unsplash.com/photos/OiJDyCr3Ohk | Delfina Iacub |
| occ-anniversary.jpg | 기념일 | https://unsplash.com/photos/56PnO1-lHbs | Annie Spratt |
| occ-congrats.jpg | 취업·졸업 | https://unsplash.com/photos/60-_Ta1Fcyk | Ella Deane |
| occ-housewarming.jpg | 집들이 | https://unsplash.com/photos/-37ysvsiUbk | Diane Wuttke |
| occ-thanks.jpg | 감사 | https://unsplash.com/photos/JJeb7OHQ7a8 | Jocelyn Morales |
| occ-cheer.jpg | 응원·위로 | https://unsplash.com/photos/e6OdPHkf9yY | Jessica Fadel |

### 카테고리 이미지 교체 기준

새 사진으로 바꿀 때도 아래 조건을 모두 지켜 주세요.

**1. 라이선스**
- Unsplash License(무료) 사진만 써요. Unsplash+(유료), 출처를 알 수 없는 사진은 쓰지 않아요.
- 바꾸면 이 표에 원본 링크와 작가를 꼭 적어요.

**2. 구도와 소품**
- 주인공 소품은 1~2개. 배경은 벽, 테이블처럼 단순한 면이에요.
- 사람 얼굴, 손이 크게 나온 사진, 상표나 글자가 크게 보이는 사진, 리본처럼 장식이 많은 사진은 피해요.
- 위아래 여백이 있어 4:3으로 잘라도 주인공이 잘리지 않는 사진을 골라요.

**3. 색과 톤 (모든 카테고리 사진을 같은 값으로 맞춤)**
- 웜그레이 `#4A4540`(어두운 곳), 그레이지 `#B0AAA2`(중간), 라이트그레이 `#F0EDE8`(밝은 곳)을 잇는 색 범위로 칠해요.
- 평균 밝기 0.66, 대비(밝기 표준편차) 0.20을 목표로 맞추고, 원래 색은 6%만 남겨요.
- 결과는 평균 밝기 0.74 ± 0.01, 채도 0.04~0.05 안이면 통과예요.
- 처리 방법: 원본을 1000×750(4:3)으로 받아 6장 모두 위 값으로 똑같이 변환했어요. 사진마다 손으로 따로 보정하지 않아요.

**4. 파일**
- 1000×750 JPG, 품질 86%, 한 장 200KB 이하예요.
- 파일 이름은 `occ-카테고리ID.jpg` (`birthday`, `anniversary`, `congrats`, `housewarming`, `thanks`, `cheer`)예요.
- alt에는 상품 이름이 아니라 사진에 실제로 보이는 것을 적어요. (`app.js`의 `IMAGES.occ_*`)

**5. 교체 뒤 확인**
- PC, 모바일에서 카드 6장 모두 사진이 뜨는지 확인해요.
- 사진을 못 불러오면 기본 이미지(`default-neutral.jpg`)로 바뀌는지 확인해요.

---

## 카테고리 이미지 · 따뜻한 톤 버전 (지금 사이트에서 쓰는 사진) · `images/category/*-warm.jpg`

03 카테고리를 '이미지 + 카테고리명'만 남기는 미니멀 디자인으로 바꾸면서, 위 그레이 톤 대신 **따뜻한 자연광 톤**으로 다시 맞췄어요. 원본 사진은 위 표와 같아요 (응원·위로 사진은 카드에서 빠져 쓰지 않음). 그레이 톤 파일은 지우지 않고 남겨 뒀어요.

| 파일 | 카테고리 | 원본 사진 |
| --- | --- | --- |
| occ-birthday-warm.jpg | 생일 | https://unsplash.com/photos/OiJDyCr3Ohk |
| occ-anniversary-warm.jpg | 기념일 | https://unsplash.com/photos/56PnO1-lHbs |
| occ-housewarming-warm.jpg | 집들이 | https://unsplash.com/photos/-37ysvsiUbk |
| occ-thanks-warm.jpg | 감사 | https://unsplash.com/photos/JJeb7OHQ7a8 |
| occ-congrats-warm.jpg | 취업·졸업 | https://unsplash.com/photos/60-_Ta1Fcyk |

### 따뜻한 톤 교체 기준 (위 '카테고리 이미지 교체 기준'의 3·4번을 이 값으로 대신함)
- **비율·크기:** 3:4 세로, 750×1000 JPG, 품질 80%, 한 장 200KB 이하
- **밝기·대비:** 평균 밝기 0.70, 대비(표준편차) 0.19를 목표로 맞춤 → 결과 평균 밝기 0.71~0.72
- **색:** 원래 색을 55%만 남겨 차분하게, 빨강 ×1.035 · 파랑 ×0.93으로 살짝 따뜻하게, 가장 어두운 곳을 4% 띄워 부드럽게
- **피할 것:** 핑크가 많은 사진, 글자·상표가 크게 보이는 사진, 소품이 많은 사진
- 5장 모두 같은 값으로 한 번에 변환해요. 사진마다 따로 손보지 않아요.

---

## 기념일 사진 (SPECIAL DATES '이런 날도 다가와요') · `images/dates/`

모두 각 사진 페이지에서 **Unsplash License**(무료, Unsplash+ 아님)임을 확인했어요.

| 파일 | 기념일 | 원본 사진 | 작가 |
| --- | --- | --- | --- |
| date-valentine.jpg | 발렌타인데이 | https://unsplash.com/photos/2TN8bSoWWeA | Clint McKoy |
| date-whiteday.jpg | 화이트데이 | https://unsplash.com/photos/3bgJzhTscYg | Diana Light |
| date-parents.jpg | 어버이날 | https://unsplash.com/photos/7IUE9fTPyhk | Hanna Pysareva |
| date-teacher.jpg | 스승의 날 | https://unsplash.com/photos/X6t0EmzKjm4 | Diana Light |
| date-pepero.jpg | 빼빼로데이 | https://unsplash.com/photos/dcPNZeSY3yk | Jennifer Pallian |
| date-christmas.jpg | 크리스마스 | https://unsplash.com/photos/QmBkVA9l_yc | G (@visualsbying) |

### 처리 기준
- **비율·크기:** 4:5 세로, 750×938 JPG, 품질 80%, 한 장 200KB 이하
- **톤:** 위 '따뜻한 톤' 카테고리 사진과 같은 색 처리(원래 색 55%, 빨강 ×1.035 · 파랑 ×0.93, 가장 어두운 곳 4% 띄움)
- **밝기:** 원래 어두운 사진(초콜릿, 트리)이 뿌옇게 바래지 않도록, 목표 밝기 0.68 쪽으로 **60%만** 끌어올림 → 결과 평균 밝기 0.51~0.77
- 6장 모두 같은 값으로 한 번에 변환해요. 사진마다 따로 손보지 않아요.

---

## 색 보정 다시 하기 · 회색 톤 → 차분한 웜 컬러 (지금 사이트의 기준)

회색 톤이 어둡고 무겁게 보여서, `images/products/`(7장)·`images/category/*-warm.jpg`(5장)·`images/dates/`(6장)을 **원본 사진에서 다시 받아** 아래 기준으로 한 번에 보정했어요. 파일 이름과 크기는 그대로예요. 위에 적은 회색 톤·따뜻한 톤 기준은 이 기준으로 대신해요.

- **색:** 무채색 사진도 따뜻해 보이도록 밝기에 따라 색을 입힘 — 어두운 곳 브라운 `#3A2A26` → 중간 로즈베이지 `#B89E92` → 밝은 곳 아이보리 `#FAF5EE`
- **채도:** 사진마다 평균 채도를 0.24 쪽으로 맞춤(원래 색의 60~105%). 쨍한 색은 강할수록 더 많이 눌러 과한 빨강·청록·핑크가 튀지 않게
- **밝기·대비:** 목표 밝기 0.64, 대비 0.19 쪽으로 50%만 옮김 (어두운 사진이 뿌옇게 바래지 않게)
- **결과:** 채도 0.11~0.37 (이전 회색 톤 0.05~0.08), 밝기 0.44~0.76
- **파일:** JPG 품질 82%, 한 장 170KB 이하
- 18장 모두 같은 값으로 한 번에 변환해요. 사진마다 따로 손보지 않아요. 메인 사진(`hero-still-life.jpg`)은 원래 컬러라 그대로 뒀어요.


---

## 2026-12 사진 교체 (포레스트 그린 · 아이보리 톤)

빛바랜 느낌의 사진을 선명하고 깊이 있는 사진으로 바꿨어요. 모두 Unsplash License(무료) 사진이에요.
보정은 모든 사진에 같은 값으로 가볍게만 했어요: 대비 +6%, 채도 +5%, 파랑 1.5% 낮춤(살짝 따뜻하게). 위의 "카테고리 이미지 교체 기준" 3번(회색조 보정)은 더 이상 쓰지 않아요.

| 파일 | 용도 | 사진 | 작가 |
| --- | --- | --- | --- |
| products/candle.jpg | 향초 | https://unsplash.com/photos/DfGYqdUl2WY | KaLisa Veer |
| products/beauty.jpg | 뷰티·핸드크림 | https://unsplash.com/photos/cTmJbqysgV8 | Aleksandrs Karevs |
| products/coffee.jpg | 커피·머그컵 | https://unsplash.com/photos/BGEqCc-bQHg | Adam Rasheed |
| products/flowers.jpg | 꽃다발 | https://unsplash.com/photos/MpHD0cRlFcE | Mushvig Niftaliyev |
| products/stationery.jpg | 문구 | https://unsplash.com/photos/bdvycycdu-M | Hayley Maxwell |
| dessert.jpg | 디저트·초콜릿 | https://unsplash.com/photos/NOhJmWEuTKw | Mila |
| products/jewelry.jpg | 주얼리 | https://unsplash.com/photos/Ki7TPcA9204 | Nataliya Melnychuk |
| products/home-decor.jpg | 홈 데코 | https://unsplash.com/photos/b90gLCRkt7Y | Anton Borzenkov |
| category/occ-birthday-warm.jpg | 생일 | https://unsplash.com/photos/aYpioIlfL2A | elnaz asadi |
| category/occ-anniversary-warm.jpg | 기념일 | https://unsplash.com/photos/tw4olON9liM | Roman Kraft |
| category/occ-congrats-warm.jpg | 취업·졸업 | https://unsplash.com/photos/o0wb7fpyvRo | Khanh Do |
| category/occ-housewarming-warm.jpg | 집들이 | https://unsplash.com/photos/vnOVs44jsog | norbert velescu |
| category/occ-thanks-warm.jpg | 감사 | https://unsplash.com/photos/vS_xn4QZyoc | Jeanyn Santiano |
| category/occ-cheer.jpg | 응원·위로 | https://unsplash.com/photos/cAnUiVqBBUE | anotherxlife |
| dates/date-valentine.jpg | 밸런타인데이 | https://unsplash.com/photos/DPNrBT1WCMs | Igor Lifar |
| dates/date-whiteday.jpg | 화이트데이 | https://unsplash.com/photos/tAIV_oN-_-M | Heather Barnes |
| dates/date-parents.jpg | 어버이날 | https://unsplash.com/photos/lWuI2fcXCjY | Aleksandra Sapozhnikova |
| dates/date-teacher.jpg | 스승의 날 | https://unsplash.com/photos/2eRNBtrRmDU | Niko Nieminen |
| dates/date-pepero.jpg | 빼빼로데이 | https://unsplash.com/photos/DHYfjAe_eeo | Jessica Loaiza |
| dates/date-christmas.jpg | 크리스마스 | https://unsplash.com/photos/iZc3rocYJZA | Maia I |

## 메인 진열대 배경 (선물 찾기 이전 영역)

| 파일 | 용도 | 사진 | 작가 |
| --- | --- | --- | --- |
| hero-linen.jpg | 메인 3D 진열대 배경 (햇빛 든 린넨 커튼과 잎 그림자) | https://unsplash.com/photos/3VSa5sbvdpc | Saad Ahmad |

아래쪽 짙은 바닥 부분은 잘라냈고, 아이보리 톤으로 따뜻하게(곱하기 #FFF8EA) 맞춘 뒤 밝기 +12%, 대비 +16%, 채도 +12% 보정했어요.

## 첫 화면 진열대 상품 사진 · `images/showcase/`

상품명과 설명(색·소재·형태)에 맞는 물건이 찍힌 사진만 골랐어요. 모두 Unsplash License(무료)예요. 판매처 공식 상품 사진은 저작권 때문에 쓰지 않았어요.
800×800(1:1)로 자르고 대비 +6%, 채도 +5%만 보정했어요.

| 파일 | 상품 (gifts.js id) | 사진 | 작가 |
| --- | --- | --- | --- |
| showcase/essay-letter.jpg | 에세이 한 권과 손편지 (12) | https://unsplash.com/photos/fSB5tMpXc9Q | Noémi Macavei-Katócz |
| showcase/hand-cream-trio.jpg | 핸드크림 3종 세트 (3) | https://unsplash.com/photos/dA6g7sG8K_4 | Nataliya Melnychuk |
| showcase/soy-candle.jpg | 소이 향초 (2) | https://unsplash.com/photos/9kIa9Lvicl0 | Chiara Guercio |
| showcase/ceramic-mug.jpg | 수제 도자기 머그 (30) | https://unsplash.com/photos/n42ogaQn32o | Annie Spratt |
| showcase/bouquet.jpg | 계절 꽃다발 (28) | https://unsplash.com/photos/JdLbwqm3ydw | Arjun Lama |
| showcase/silver-necklace.jpg | 실버 목걸이 (49) | https://unsplash.com/photos/VLy8wPYpV9s | FANQI |
| showcase/reed-diffuser.jpg | 리드 디퓨저 (13) | https://unsplash.com/photos/8bZN2Rd0uME | Chamfjord. |

---

## 선물 130개 확장 · `images/gifts/`

선물마다 이름과 설명에 맞는 사진을 한 장씩 골랐고, 같은 사진을 두 번 쓰지 않아요. 모두 Unsplash 사진이며, 검색 결과에서 Unsplash+(유료) 표시가 있는 사진은 뺐어요.
800×800(1:1)로 자르고 대비 +6%, 채도 +5%, 파랑 1.5% 낮춤으로 모두 똑같이 보정했어요. (진열대 선물 7개는 위 `images/showcase/` 사진을 그대로 써요.)

| 파일 | 상품 | 사진 | 작가 |
| --- | --- | --- | --- |
| gift-001.jpg | 보온·보냉 텀블러 | https://unsplash.com/photos/OE2xZeARDV8 | Tom Lee |
| gift-004.jpg | 드립백 커피 샘플러 | https://unsplash.com/photos/7kZXH664hdk | Yachi Chou |
| gift-005.jpg | 입욕제 세트 | https://unsplash.com/photos/CX_vgt1fG7c | Eir Health |
| gift-006.jpg | 새틴 수면 안대 | https://unsplash.com/photos/6DPflZmWpnA | Mandy Liz |
| gift-007.jpg | 도자기 머그잔 2개 세트 | https://unsplash.com/photos/7FdGXKejOE0 | sareh Askarzadeh |
| gift-008.jpg | 허브티 샘플러 | https://unsplash.com/photos/lIZG9Qmtals | Neringa Normantaite |
| gift-009.jpg | 드라이플라워 미니 다발 | https://unsplash.com/photos/Vxm213warDA | insung yoon |
| gift-010.jpg | 무선 충전 패드 | https://unsplash.com/photos/r0Do56ntkBs | Mikey Wu |
| gift-011.jpg | 가죽 마우스패드 | https://unsplash.com/photos/_g0SLFllfBY | Muhammet SAIN |
| gift-014.jpg | 가죽 카드지갑 | https://unsplash.com/photos/em37kS8WJJQ | Stephen Phillips - Hostreviews.co.uk |
| gift-016.jpg | 핸드드립 세트 | https://unsplash.com/photos/F0XGFD9Z1Uk | Nadia Valko |
| gift-017.jpg | 대용량 디퓨저 | https://unsplash.com/photos/8bZN2Rd0uME | Chamfjord. |
| gift-018.jpg | 고급 핸드크림 선물 세트 | https://unsplash.com/photos/TzVqLUrFW5U | Miska Sage |
| gift-019.jpg | 니트 커버 보온 물주머니 | https://unsplash.com/photos/4XlKcKpmjwU | Yuliia Pakhomova |
| gift-020.jpg | 미니 블루투스 스피커 | https://unsplash.com/photos/gbG65gRAGx4 | Nicolas J Leclercq |
| gift-021.jpg | 원목 서빙 트레이 | https://unsplash.com/photos/UvdavRxRZ3c | Ben Schnell |
| gift-022.jpg | 무드등 | https://unsplash.com/photos/fr5OudrHYdQ | Amirhosain Gazor |
| gift-023.jpg | 가죽 명함 지갑 | https://unsplash.com/photos/chB-ff0cgCU | charlesdeluvio |
| gift-024.jpg | 진공 보온병 | https://unsplash.com/photos/aOFGgG816ac | Michał Bożek |
| gift-025.jpg | 스페셜티 원두 | https://unsplash.com/photos/7QlJ79Cj43w | Nadia Valko |
| gift-026.jpg | 실크 수면 안대·베개 커버 | https://unsplash.com/photos/yJtAmnvc1bs | MANITO SILK |
| gift-027.jpg | 자동 장우산 | https://unsplash.com/photos/MfRBxyppd30 | Eyram ds |
| gift-029.jpg | 홈트레이닝 요가 매트 | https://unsplash.com/photos/bHEoayA42qg | Louise Vildmark |
| gift-031.jpg | 무선 이어폰 | https://unsplash.com/photos/_h50cvQCj_M | Yasin Hasan |
| gift-032.jpg | 만년필 | https://unsplash.com/photos/hjwKMkehBco | Álvaro Serrano |
| gift-033.jpg | 미니 마사지건 | https://unsplash.com/photos/evh3_T7G_YA | Kedibone Isaac Makhumisane |
| gift-034.jpg | 가죽 반지갑 | https://unsplash.com/photos/Xbjf9nnEQ4s | Kisetsu Co |
| gift-035.jpg | 프리미엄 차 선물 세트 | https://unsplash.com/photos/mumpl9-D7Uc | Alisher Sharip |
| gift-036.jpg | 니트 머플러 | https://unsplash.com/photos/zhpCD4Y-sVg | Maria Kovalets |
| gift-037.jpg | 핸드메이드 도자기 볼 세트 | https://unsplash.com/photos/bgIO-u4GEfI | Tom Crew |
| gift-038.jpg | 와인과 와인잔 세트 | https://unsplash.com/photos/GPwuH2q9mcs | Wolfgang Hasselmann |
| gift-039.jpg | 무드 조명 스탠드 | https://unsplash.com/photos/PO6n1RM_pbY | Costa Live |
| gift-040.jpg | 콤팩트 무선 키보드 | https://unsplash.com/photos/cVUPic1cbd4 | Martin Garrido |
| gift-041.jpg | 소용량 향수 | https://unsplash.com/photos/So4eFi-d1nc | Jessica Weiller |
| gift-042.jpg | 나무 족욕통 | https://unsplash.com/photos/xugoOgRPngU | Toranong Mahachai |
| gift-043.jpg | 디자인 전기 포트 | https://unsplash.com/photos/6Pd4M4L25DU | Andrew Valdivia |
| gift-044.jpg | 즉석 카메라 | https://unsplash.com/photos/nz6-kxqlQ6c | Oleksii Karavan |
| gift-045.jpg | 스마트 밴드 | https://unsplash.com/photos/VFf1E46qEek | Pongsakorn Sasibutr |
| gift-046.jpg | 리넨 등 쿠션 | https://unsplash.com/photos/bezUUktFXSI | Deconovo |
| gift-047.jpg | 노이즈 캔슬링 헤드폰 | https://unsplash.com/photos/lUMj2Zv5HUE | Luke Peterson |
| gift-048.jpg | 가죽 서류 가방 | https://unsplash.com/photos/BnG4KWAzt9c | Alexandr Sadkov |
| gift-050.jpg | 가죽 스트랩 손목시계 | https://unsplash.com/photos/xfNeB1stZ_0 | Jaelynn Castillo |
| gift-051.jpg | 캡슐 커피 머신 | https://unsplash.com/photos/hHHJ1UNFDYM | Frank Ng |
| gift-052.jpg | 소형 공기청정기 | https://unsplash.com/photos/Yslpbknkg6Y | Nicholas Ng |
| gift-053.jpg | 호텔식 침구 세트 | https://unsplash.com/photos/lTrbjFd8Iwo | Gabriel Alenius |
| gift-054.jpg | 스마트워치 | https://unsplash.com/photos/FPEBZJLD8Rs | pratik prasad |
| gift-056.jpg | 도자기 원데이 클래스 이용권 | https://unsplash.com/photos/5fO9grtkVYo | Laura Tommasina |
| gift-057.jpg | 핸디형 무선 청소기 | https://unsplash.com/photos/tmw-sC48Rb8 | Dreame Vacuum Cleaner |
| gift-058.jpg | 스파 이용권 | https://unsplash.com/photos/NuyIyDkQYNw | Snejina Nikolova |
| gift-059.jpg | 디자인 탁상 조명 | https://unsplash.com/photos/-Gem15xQAE4 | Andy Bob |
| gift-060.jpg | 전자책 리더기 | https://unsplash.com/photos/K5h_45qTybI | Spencer |
| gift-061.jpg | 니트 비니 | https://unsplash.com/photos/lJ3ODl-WuDs | Rainier Watch |
| gift-062.jpg | 가죽 장갑 | https://unsplash.com/photos/5fnmt6S7y4o | Omar Al-Ghosson |
| gift-063.jpg | 캔버스 토트백 | https://unsplash.com/photos/smTDI-z1rlY | Brando Makes Branding |
| gift-064.jpg | 실크 스카프 | https://unsplash.com/photos/XJJRjzkYTiY | Branislav Rodman |
| gift-065.jpg | 가죽 벨트 | https://unsplash.com/photos/eNEa7Gsfzzs | seeetz |
| gift-066.jpg | 선글라스 | https://unsplash.com/photos/lSl94SZHRgA | Kiran CK |
| gift-067.jpg | 양말 선물 세트 | https://unsplash.com/photos/u7N77YRs9g0 | NIKHIL |
| gift-068.jpg | 진주 드롭 귀걸이 | https://unsplash.com/photos/3ai_aJpH9hA | Nataliia Hordiiuk |
| gift-069.jpg | 골드 후프 귀걸이 | https://unsplash.com/photos/77vl4dH6KKQ | Oscar Ramirez |
| gift-070.jpg | 실버 큐빅 반지 | https://unsplash.com/photos/kuko1hX_kXw | Sabrianna |
| gift-071.jpg | 골드 커플링 | https://unsplash.com/photos/hNo86T4HMZM | Adi Albulescu |
| gift-072.jpg | 진주 목걸이 | https://unsplash.com/photos/QMBar9xvhMU | Paige Johnson |
| gift-073.jpg | 골드 펜던트 목걸이 | https://unsplash.com/photos/QkZgJ7jWzIs | Atul Mohan |
| gift-074.jpg | 실버 하트 팔찌 | https://unsplash.com/photos/nMvAcGHF0iQ | Ian Talmacs |
| gift-075.jpg | 그린 원석 팔찌 | https://unsplash.com/photos/vJRvABwAWX8 | Max Ducourneau |
| gift-076.jpg | 가죽 주얼리 박스 | https://unsplash.com/photos/ZCtNONJsg-Q | Al Rahmaniyah Packaging |
| gift-077.jpg | 골드 체인 팔찌 | https://unsplash.com/photos/oO0JAOJhquk | Nataliya Melnychuk |
| gift-078.jpg | 코럴 립스틱 | https://unsplash.com/photos/NnsqpLjiA94 | Evangeline Sarney |
| gift-079.jpg | 수분 세럼 | https://unsplash.com/photos/gtxxkGEoaBM | Muhammad Sulyman |
| gift-080.jpg | 수제 비누 세트 | https://unsplash.com/photos/gKqUuChJ83g | Sincerely Media |
| gift-081.jpg | 메이크업 브러시 세트 | https://unsplash.com/photos/PEttXYw9hi8 | Edz Norton |
| gift-082.jpg | 아이섀도 팔레트 | https://unsplash.com/photos/THqdExpC5eE | zeliang xiao |
| gift-083.jpg | 우드 헤어 브러시 | https://unsplash.com/photos/yY8AcUBwQs8 | micheile henderson |
| gift-084.jpg | 네일 컬러 세트 | https://unsplash.com/photos/S6crviGv5wY | pure julia |
| gift-085.jpg | 인센스 스틱·홀더 세트 | https://unsplash.com/photos/d_YI6RQdyoE | petr sidorov |
| gift-086.jpg | 테이퍼 캔들·촛대 세트 | https://unsplash.com/photos/AXLIQij30r0 | Phil Hearing |
| gift-087.jpg | 페이스 오일 | https://unsplash.com/photos/F7_TdvQTINs | Kadarius Seegars |
| gift-088.jpg | 에센셜 오일 | https://unsplash.com/photos/0FHNXqyqgg4 | Kadarius Seegars |
| gift-089.jpg | 아로마 디퓨저 세트 | https://unsplash.com/photos/AuhPy2NofM0 | volant |
| gift-090.jpg | 라벤더 사쉐 세트 | https://unsplash.com/photos/-Vic1xu_sPI | Amy Vosters |
| gift-091.jpg | 몬스테라 화분 | https://unsplash.com/photos/bwsTJMnhcwE | feey |
| gift-092.jpg | 도자기 화병 | https://unsplash.com/photos/WUrXahlyjBo | Mathilde Langevin |
| gift-093.jpg | 청키 니트 블랭킷 | https://unsplash.com/photos/VSRjzIj0148 | Bearaby |
| gift-094.jpg | 미니멀 벽시계 | https://unsplash.com/photos/L0xOtAnv94Y | Ocean Ng |
| gift-095.jpg | 베이지 와플 담요 | https://unsplash.com/photos/ftj5cJbA2UY | Sohail Asim |
| gift-096.jpg | 대용량 보조배터리 | https://unsplash.com/photos/7JbgHNq4h4k | Andrey Matveev |
| gift-097.jpg | 태블릿과 펜슬 | https://unsplash.com/photos/ipgtlzD86O4 | Kelly Sikkema |
| gift-098.jpg | 미러리스 카메라 | https://unsplash.com/photos/InK0X-GDjrQ | Maddy |
| gift-099.jpg | 턴테이블 | https://unsplash.com/photos/F-B7kWlkxDQ | Travis Yewell |
| gift-100.jpg | 미니 빔프로젝터 | https://unsplash.com/photos/WU4ek4KCyjw | Dylan Calluy |
| gift-101.jpg | 가죽 다이어리 | https://unsplash.com/photos/i-ut6Z7qOnc | Rich Smith |
| gift-102.jpg | 메탈 볼펜 | https://unsplash.com/photos/19j818eW0s8 | CHUTTERSNAP |
| gift-103.jpg | 코퍼 스탠드 조명 | https://unsplash.com/photos/VDPauwJ_sHo | Sincerely Media |
| gift-104.jpg | 실링 왁스 스탬프 세트 | https://unsplash.com/photos/j0VL_haSyhM | SHAN LU |
| gift-105.jpg | 우드 탁상 달력 | https://unsplash.com/photos/mBRtqyC_Iq0 | Blessing Ri |
| gift-106.jpg | 우드 데스크 트레이 | https://unsplash.com/photos/msvtLRzW8aY | Sayan Majhi |
| gift-107.jpg | 파스텔 색연필 세트 | https://unsplash.com/photos/49iJ7bzbCoI | Lucas George Wendt |
| gift-108.jpg | 모래시계 | https://unsplash.com/photos/Xd_H7iOwKN0 | Gaelle Marcel |
| gift-109.jpg | 수제 초콜릿 박스 | https://unsplash.com/photos/Kfdvn0cW9FE | sooji min |
| gift-110.jpg | 마카롱 선물 세트 | https://unsplash.com/photos/2Zlvt-Uf73s | Taylor Vick |
| gift-111.jpg | 천연 꿀 선물 | https://unsplash.com/photos/Asj5DFw8UAw | Art Rachen |
| gift-112.jpg | 과일 바구니 | https://unsplash.com/photos/B03lGNvTxGs | Nataliya Melnychuk |
| gift-113.jpg | 버터 쿠키 틴 | https://unsplash.com/photos/xbi2PLd-X04 | Lee Milo |
| gift-114.jpg | 프리미엄 올리브 오일 | https://unsplash.com/photos/uOBApnN_K7w | Roberta Sorge |
| gift-115.jpg | 딸기 생크림 케이크 | https://unsplash.com/photos/7ourhaJ2sJc | Summer Time |
| gift-116.jpg | 원목 체스 세트 | https://unsplash.com/photos/hayc4n2dI-k | Daniel Stiel |
| gift-117.jpg | 직소 퍼즐 | https://unsplash.com/photos/SqjhKY9877M | Jonny Gios |
| gift-118.jpg | 캠핑 랜턴 | https://unsplash.com/photos/j5UrlJ6urKQ | Evgeni Tcherkasski |
| gift-119.jpg | 곰인형 | https://unsplash.com/photos/8xpfM2QHJSE | Izabelly Marques |
| gift-120.jpg | 뜨개질 키트 | https://unsplash.com/photos/tkoRh1YvIQU | la crafter |
| gift-121.jpg | 수채화 물감 세트 | https://unsplash.com/photos/BZUo9Tf83HQ | Wioleta Zakrzewska |
| gift-122.jpg | 원목 장난감 기차 | https://unsplash.com/photos/wwNSR5Cs_MY | Jacek Pobłocki |
| gift-123.jpg | 공연 관람권 | https://unsplash.com/photos/ebsrin6WqxQ | Liam McGarry |
| gift-124.jpg | 전시 관람권 | https://unsplash.com/photos/DeTWuVp6prg | Zalfa Imani |
| gift-125.jpg | 호텔 숙박권 | https://unsplash.com/photos/0ppqZpWTkXE | João Emanuel |
| gift-126.jpg | 글램핑 이용권 | https://unsplash.com/photos/VvYgkDlwbkE | Lindsay Doyle |
| gift-127.jpg | 쿠킹 클래스 이용권 | https://unsplash.com/photos/uB7q7aipU2o | Jonathan Borba |
| gift-128.jpg | 서핑 강습권 | https://unsplash.com/photos/eDvBvr3ZZWk | Frames For Your Heart |
| gift-129.jpg | 영화 관람권 | https://unsplash.com/photos/tAaCtM453kM | Lennon Cheng |
| gift-130.jpg | 하드 캐리어 | https://unsplash.com/photos/5SWgIJSsVJo | Kit (formerly ConvertKit) |
| gift-131.jpg | 가죽 여권 지갑 | https://unsplash.com/photos/FMuxPtlE89E | Sidney Pearce |
| gift-132.jpg | 견과·건과일 선물 세트 | https://unsplash.com/photos/pUa1On18Jno | Maksim Shutov |

## products.js 상품 사진

`products.js`(id 133부터)의 사진은 저장소에 복사하지 않고 각 판매처의 공식 상품 사진 주소를 그대로 불러옵니다. 저작권은 각 브랜드와 판매처에 있으며, 출처는 상품마다 적힌 `seller`와 `url`입니다.
