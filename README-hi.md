<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-plugin-dev/main/docs/assets/dsh-plugin-dev-tool-card-2026-12-13.png" width="100%" alt="dsh-plugin-dev वास्तविक टूल-परिणाम कार्ड (DeepSeek Harness Web UI): खुला bash कॉल जो node bin/dsh-dev.js check का असली आउटपुट दिखाता है — R1–R18 स्टैटिक जाँच पंक्तियाँ (16 pass / 1 warn / 0 fail) और preflight सारांश">

<sub>वास्तविक स्क्रीनशॉट (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): DeepSeek Harness Web UI में <code>bash</code> टूल-परिणाम कार्ड का वास्तविक रेंडर — कमांड <code>node bin/dsh-dev.js check /tmp/cli-card-demo</code> इस रिपॉज़िटरी में सचमुच चलाया गया और कार्ड उसका असली आउटपुट दिखाता है (R1–R18 स्टैटिक जाँच पंक्तियाँ (16 pass / 1 warn / 0 fail) और preflight सारांश); जाँचा गया लक्ष्य <code>dsh-dev new</code> से बना demo-plugin ढाँचा है। सत्र इसी वास्तविक आउटपुट से बने host-validated v4 fixture के रूप में बनाया गया, अलग <code>DSH_HOME</code> में रेंडर हुआ और Playwright से कैप्चर किया गया; कमांड, सिलेक्टर, assertions और sha256 रिपॉज़िटरी रूट के <code>capture.json</code> में दर्ज हैं। जनरेट किया गया hero अब भी एक illustrative संपत्ति है जो पुराने लिंक के लिए <code>docs/assets/</code> में रखी गई है।</sub>

# dsh-plugin-dev

वर्तमान संस्करण `0.3.11`।

**एक ही कमांड में DSH प्लगइन का पूरा चक्र — स्कैफ़ोल्ड, प्रीफ़्लाइट, स्मोक टेस्ट और प्रकाशन-पूर्व जाँच।**

DeepSeek Harness प्लगइन लेखकों के लिए पतला डिस्पैचर: छह क्रियाएँ उन टूल्स की ओर जाती हैं जो परिवार पहले से देता है, और इसे इंस्टॉल करने पर सिर्फ़ एक एक्ज़ीक्यूटेबल `dsh-dev` जुड़ता है — कोई कॉन्फ़िग फ़ाइल नहीं, कोई डेमन नहीं, काम खत्म होते ही बंद।

अंतिम सत्यापन: DeepSeek Harness `dsh-v0.3.0-rc.4` (2026-12-18).

[इंस्टॉल](#तीन-चरणों-में-शुरुआत) · [कॉन्फ़िगरेशन](#कॉन्फ़िगरेशन) · [FAQ](#faq) · [简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![npm](https://img.shields.io/npm/v/dsh-plugin-dev?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-dev)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-dev/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-dev/actions/workflows/test.yml)
[![Node](https://img.shields.io/badge/node-%3E%3D24.9.0-339933?style=flat-square&labelColor=2B3245)](#तीन-चरणों-में-शुरुआत)

[![Stars](https://img.shields.io/github/stars/PerryLink/dsh-plugin-dev?style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-dev/stargazers)
[![npm downloads](https://img.shields.io/npm/dm/dsh-plugin-dev?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-dev)
[![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-dev)

```sh
npm i -g dsh-plugin-dev    # dsh-dev कमांड इंस्टॉल करता है
npx dsh-plugin-dev --help  # या बिना इंस्टॉल किए आज़माएँ
```

</div>

<sub>सामुदायिक टूल, DeepSeek से असंबद्ध। कैनोनिकल रिपॉज़िटरी: <https://github.com/PerryLink/dsh-plugin-dev> (Gitee एक मिरर है)।</sub>

## यह क्या है

`dsh-dev` DSH प्लगइन विकास चक्र का एकल प्रवेश-द्वार है: स्कैफ़ोल्ड, प्रीफ़्लाइट, टूलचेन, अलग-थलग स्मोक टेस्ट, प्रकाशन-पूर्व जाँच और अपग्रेड — छह क्रियाएँ एक ही कमांड में। यह स्वयं इनमें से कुछ भी लगभग नहीं बनाता: `new` काम `dsh-plugin-start` को सौंपता है, `check` काम `dsh-plugin-ready` को, `tools` काम `dsh-plugin-tools` को, और `upgrade` केवल `dsh-codemod` खोजकर उसे कॉल करता है; इस रेपो का असली ऑर्केस्ट्रेशन `test` और `submit` हैं। तीनों उप-टूल सामान्य npm निर्भरताओं के रूप में साथ आते हैं, इसलिए एक ग्लोबल इंस्टॉल से छहों क्रियाएँ मिल जाती हैं।

पैकेज का नाम `dsh-plugin-dev` और कमांड का नाम `dsh-dev` जानबूझकर अलग है: `dsh-primer` पहले से एक `dsh-plugin-dev` एक्ज़ीक्यूटेबल रखता है, और छोटा नाम दोनों को साथ चलने देता है। और चूँकि यह DSH प्लगइन नहीं है — कोई profile माउंट नहीं करता, `cordis.patch.yml` की ज़रूरत नहीं, होस्ट प्रोसेस में नहीं रहता — यह बस एक साधारण Node CLI है जो काम पूरा होते ही बंद हो जाती है।

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-plugin-dev/main/docs/assets/dsh-plugin-dev-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-plugin-dev/main/docs/assets/dsh-plugin-dev-flow-v5-light.svg" width="100%" alt="dsh-plugin-dev डिस्पैच ट्री: argv रूट दो अलग गहराई की उप-शाखाओं में बँटता है — बाईं ओर चार हस्तांतरण (new / check / tools / upgrade), दाईं ओर वे दो कमांड जो यह रिपॉज़िटरी खुद ऑर्केस्ट्रेट करता है (test की अस्थायी DSH_HOME में छह-चरणीय श्रृंखला और submit की पाँच-स्तरीय चेकर सीढ़ी); दोनों एक ही process.exitCode 0 / 1 / 2 / 3 लौटाते हैं">
</picture>

![dsh-plugin-dev का इलस्ट्रेटिव टर्मिनल-आउटपुट रेंडर](https://raw.githubusercontent.com/PerryLink/dsh-plugin-dev/main/docs/assets/dsh-plugin-dev-demo.gif)

*इस रिपॉज़िटरी के इलस्ट्रेटिव मॉकअप का एनिमेटेड रीप्ले (2026-11-21)।*

## तीन चरणों में शुरुआत

1. **इंस्टॉल करें** (Node `>=24.9.0`):

   ```sh
   npm i -g dsh-plugin-dev      # ग्लोबल इंस्टॉल; फिर dsh-dev इस्तेमाल करें
   npx dsh-plugin-dev --version # या बिना इंस्टॉल किए चलाएँ
   ```

   कोई बिल्ड चरण नहीं और कोई profile चुनने की ज़रूरत नहीं — यह होस्ट का कोई एक्सटेंशन रजिस्टर नहीं करता।

2. **स्कैफ़ोल्ड बनाएँ और प्रीफ़्लाइट चलाएँ**:

   ```sh
   dsh-dev new my-plugin --dir ./my-plugin
   cd my-plugin
   dsh-dev check . --strict
   ```

   `new` यानी `dsh-plugin-start` का उपनाम; `--client` ब्राउज़र-आधा हिस्सा भी बनाता है। `check` यानी `dsh-plugin-ready` का उपनाम; `--strict` चेतावनियों को भी विफलता मानता है।

3. **अलग-थलग वातावरण में स्मोक टेस्ट**:

   ```sh
   dsh-dev test . --boot
   ```

   ```text
   dsh-dev test: pass
   target: /path/to/my-plugin
     PASS dsh plugin --profile test add /path/to/my-plugin
     PASS dsh --profile test --dump-config
     PASS dsh --profile test --no-open --port 0
     PASS dsh plugin --profile test remove my-plugin
   not claimed: full UI/boot, C3 certification, security audit
   ```

   `test` एक नई अस्थायी डायरेक्टरी को `DSH_HOME` बनाता है, वहीं इंस्टॉल, कॉन्फ़िग डंप और रिमूव करता है, और अंत में पूरी डायरेक्टरी हटा देता है; `--boot` केवल एक स्टार्टअप URL पकड़ता है, और URL न मिलने का अर्थ `blocked` है, प्लगइन खराब होना नहीं।

   *Observed from `src/dev.js:41-59`; `src/host-test.js:28-118`*

**अनइंस्टॉल**: `npm uninstall -g dsh-plugin-dev`.

## मुख्य क्षमताएँ

छह क्रियाएँ, एक प्रवेश-द्वार। `dsh-dev` केवल आर्ग्युमेंट सामान्य करके आगे भेजता है; असली जाँच उप-टूल्स में रहती है। `--help` और `--version` अंतर्निहित हैं, और अज्ञात कमांड उपयोग-विवरण छापकर 1 लौटाता है।

- **`new` — नया प्लगइन शुरू करें।** `dsh-plugin-start` को सौंपता है: `--dir` लक्ष्य डायरेक्टरी चुनता है, `--client` ब्राउज़र-आधा हिस्सा भी बनाता है।
- **`check` — भेजने से पहले प्रीफ़्लाइट।** `dsh-plugin-ready` को सौंपता है: `--json` मशीन-पठनीय आउटपुट देता है, `--strict` चेतावनियों को विफलता बना देता है।
- **`tools` — टूलचेन प्रबंधन।** `dsh-plugin-tools` को सौंपता है, जिसमें `list`, `doctor`, `install` और `update` उप-कमांड हैं; यह इंस्टॉल करने के बजाय सटीक `npm install -g` कमांड छापता है।
- **`test` — अलग-थलग स्मोक टेस्ट।** अस्थायी `DSH_HOME` में इंस्टॉल, कॉन्फ़िग डंप और रिमूव चलाता है; `--boot` एक `--port 0` प्रोब भी शुरू करके URL पकड़ता है। एग्ज़िट कोड `0` पास, `2` फेल, `3` ब्लॉक्ड।
- **`submit` — प्रकाशन-पूर्व जाँच।** पहले `dsh-plugin-spec` (पुराना नाम `dsh-standards` भी चलता है) का `entry-validate` checkout ढूँढता है, न मिलने पर इस पैकेज में शामिल वही चेकर चलाता है, और अंत में संगत उपसमुच्चय पर आता है। C3 केवल FLOW है: होस्ट साक्ष्य के बिना `not-applicable`, और कोई स्कोर, रैंकिंग या प्रमाणन नहीं।
- **`upgrade` — कोडमॉड को हैंडऑफ़।** `dsh-codemod` खोजता है: मिले तो काम सौंप देता है, न मिले तो इंस्टॉल कमांड छापकर 3 लौटाता है।

```text
dsh-dev new     ──▶ dsh-plugin-start
dsh-dev check   ──▶ dsh-plugin-ready
dsh-dev tools   ──▶ dsh-plugin-tools
dsh-dev test    ──▶ temp DSH_HOME · add → dump-config → remove
dsh-dev submit  ──▶ entry-validate · compat subset
dsh-dev upgrade ──▶ dsh-codemod
```

### कमांड सारांश

| कमांड | उपनाम | मुख्य फ़्लैग | किसे सौंपता है |
|---|---|---|---|
| `dsh-dev new` | `start` | `--dir` `--client` | `dsh-plugin-start` |
| `dsh-dev check` | `ready` | `--json` `--strict` | `dsh-plugin-ready` |
| `dsh-dev tools` | — | `list` `doctor` `install` `update` | `dsh-plugin-tools` |
| `dsh-dev test` | — | `--json` `--boot` | यह रेपो: अस्थायी `DSH_HOME` |
| `dsh-dev submit` | — | `--standards` `--meta` `--host-evidence` `--host-version` `--json` | `entry-validate` या अंतर्निहित चेकर |
| `dsh-dev upgrade` | — | — | `dsh-codemod` |

## कॉन्फ़िगरेशन

`dsh-dev` की कोई कॉन्फ़िग फ़ाइल नहीं और लिखने के लिए कोई ग्लोबल स्थिति नहीं: सभी स्विच कमांड-लाइन फ़्लैग हैं, और उनमें से अधिकतर ज्यों के त्यों आगे वाले टूल को भेजे जाते हैं। यह केवल एक एनवायरनमेंट वेरिएबल पढ़ता है — `DSH_STANDARDS_DIR` — जिसे `submit` चेकर checkout खोजते समय सबसे पहले देखता है।

सबसे आम फ़्लैग:

| फ़्लैग | कमांड | अर्थ |
|---|---|---|
| `--help` / `-h` | सभी | पूरा उपयोग छापता है; बिना किसी आर्ग्युमेंट के यही होता है |
| `--version` / `-v` | सभी | संस्करण छापता है |
| `--dir <dir>` | `new` | लक्ष्य डायरेक्टरी, डिफ़ॉल्ट रूप से प्लगइन नाम |
| `--json` | `check` `test` `submit` | मशीन-पठनीय JSON आउटपुट |
| `--strict` | `check` | चेतावनियाँ भी विफलता (आगे भेजा जाता है) |
| `--boot` | `test` | होस्ट स्टार्टअप URL का एक अतिरिक्त प्रोब |
| `--meta <file>` | `submit` | रेपो मेटाडेटा: `repo`, `topics`, `archived` |

<details>
<summary>पूरी फ़्लैग तालिका (11)</summary>

| फ़्लैग | कमांड | डिफ़ॉल्ट | अर्थ |
|---|---|---|---|
| `--help` / `-h` | सभी | — | उपयोग छापकर 0 से बाहर |
| `--version` / `-v` | सभी | — | संस्करण छापकर 0 से बाहर |
| `--dir <dir>` | `new` | प्लगइन नाम | लक्ष्य डायरेक्टरी |
| `--client` | `new` | बंद | ब्राउज़र-आधा हिस्सा भी बनाएँ (आगे भेजा जाता है) |
| `--json` | `check` `test` `submit` | बंद | मशीन-पठनीय JSON आउटपुट |
| `--strict` | `check` | बंद | चेतावनियाँ विफलता मानें (आगे भेजा जाता है) |
| `--boot` | `test` | बंद | `dsh --profile test --no-open --port 0` भी चलाएँ और URL पकड़ें |
| `--standards <checkout>` | `submit` | स्वतः पहचान | स्पष्ट `dsh-plugin-spec` या `dsh-standards` checkout |
| `--meta <file>` | `submit` | कोई नहीं | रेपो मेटाडेटा (`repo` / `topics` / `archived`) |
| `--host-evidence <file>` | `submit` | कोई नहीं | होस्ट साक्ष्य; `dsh-evidence/1` स्वतः रूपांतरित होता है |
| `--host-version <ver>` | `submit` | कोई नहीं | C4 को भेजा जाने वाला होस्ट संस्करण |

</details>

### एग्ज़िट कोड

| कोड | अर्थ | कहाँ |
|---|---|---|
| `0` | पास, या सामान्य समाप्ति | सभी कमांड |
| `1` | अज्ञात कमांड या गलत आर्ग्युमेंट | `dsh-dev`, `upgrade` का असफल हैंडऑफ़ |
| `2` | जाँच विफल | `test`, `submit` |
| `3` | ब्लॉक्ड या अधूरा | `test` (वातावरण अनुपलब्ध), `submit` (incomplete), `upgrade` (`dsh-codemod` नहीं) |

## FAQ

<details>
<summary>इसका तीन उप-टूल्स से क्या संबंध है?</summary>

यह कार्यान्वयन पैकेजों के ऊपर एक पतला डिस्पैचर है। `dsh-plugin-start`, `dsh-plugin-ready` और `dsh-plugin-tools` इस पैकेज की सामान्य npm निर्भरताएँ हैं और साथ ही इंस्टॉल होती हैं — इन्हें अलग से कभी इंस्टॉल नहीं करना पड़ता। `dsh-dev` केवल आर्ग्युमेंट उनके एंट्री पॉइंट तक पहुँचाता है। उप-टूल्स को सीधे चलाना भी काम करता है; बस एक के बजाय तीन कमांड याद रखने पड़ते हैं।

</details>

<details>
<summary>क्या `test` मेरे असली ~/.dsh को छूता है?</summary>

नहीं। `test` `mkdtemp` से एक अस्थायी डायरेक्टरी बनाकर `DSH_HOME` वहीं सेट करता है, इसलिए इंस्टॉल, कॉन्फ़िग डंप और रिमूव वहीं होते हैं। यदि हल किया गया पथ असली `~/.dsh` के बराबर निकले तो यह चलने से इनकार कर देता है। सफ़ाई `finally` ब्लॉक में है, इसलिए अस्थायी डायरेक्टरी हमेशा हटती है।

</details>

<details>
<summary>`blocked` और `fail` में क्या अंतर है?</summary>

`blocked` का अर्थ है कि वातावरण किसी पूर्व-शर्त को पूरा नहीं करता — लक्ष्य डायरेक्टरी में `package.json` नहीं, या `PATH` पर `dsh` / `pnpm` नहीं — और यह पास नहीं है; एग्ज़िट कोड `3` है। `fail` का अर्थ है कि कोई कमांड वास्तव में विफल हुआ; एग्ज़िट कोड `2` है। दोनों में से कोई हरा नहीं है।

</details>

<details>
<summary>क्या `submit` मेरे प्लगइन को स्कोर या प्रमाणित करता है?</summary>

नहीं। `submit` केवल प्रकाशन-पूर्व संगति जाँचता है: पहले `entry-validate`, फिर अंतर्निहित चेकर, और अंत में संगत उपसमुच्चय; आउटपुट में स्पष्ट रूप से `not a certification` लिखा होता है। C3 केवल FLOW है, होस्ट साक्ष्य न होने पर `not-applicable` दर्ज होता है और कभी विफलता नहीं गिना जाता। कोई स्कोर, रैंकिंग या आधिकारिक समर्थन नहीं।

</details>

<details>
<summary>क्या इसके लिए DSH इंस्टॉल होना ज़रूरी है?</summary>

स्थिर कमांडों के लिए नहीं: `new`, `check`, `tools`, `submit` और `upgrade` सब लोकल चलते हैं और कोई होस्ट शुरू नहीं करते। केवल `test` `PATH` पर मौजूद `dsh` और `pnpm` को कॉल करता है (और `--boot` वास्तव में एक बार `dsh` चलाता है); ये न मिलें तो परिणाम `blocked` है। टूल स्वयं केवल Node `>=24.9.0` माँगता है।

</details>

## ज्ञात सीमाएँ

- **केवल डिस्पैच, कार्यान्वयन नहीं।** स्कैफ़ोल्ड, स्थिर जाँच और टूलचेन तर्क उप-टूल्स में रहते हैं, इसलिए व्यवहार उनके संस्करणों के साथ बदलता है (अभी `dsh-plugin-start@0.2.1`, `dsh-plugin-ready@0.2.2`, `dsh-plugin-tools@0.2.2` पर पिन)।
- **`test` पूरा UI/बूट टेस्ट नहीं है।** यह केवल इंस्टॉल, कॉन्फ़िग डंप और रिमूव की श्रृंखला जाँचता है; `--boot` भी एक ही स्टार्टअप URL पकड़ता है और न मिलने पर `blocked` दर्ज करता है। आउटपुट में शब्दशः `not claimed: full UI/boot` लिखा होता है।
- **`submit` प्रमाणन नहीं देता।** स्टैंडर्ड्स checkout के बिना यह अंतर्निहित चेकर या संगत उपसमुच्चय चलाता है और अधिकतम `pass-with-warnings` तक पहुँचता है; होस्ट साक्ष्य के बिना C3 `not-applicable` है; कोई स्कोर, रैंकिंग या प्रमाणन नहीं।
- **`upgrade` में कोडमॉड शामिल नहीं।** यह केवल `dsh-codemod` खोजकर कॉल करता है; कमांड न मिलने पर इंस्टॉल मार्गदर्शन के साथ 3 लौटाता है।
- **बाहरी कमांड ज़रूरी हैं।** `dsh`, `pnpm` और `dsh-codemod` का `PATH` पर होना आवश्यक है; Windows पर पहचान `where` से और बाकी जगह `which` से होती है।
- **Node संस्करण कड़ी सीमा है।** `>=24.9.0`; इससे पुराने संस्करण पर यह न इंस्टॉल होता है न चलता है।

## विकास

```sh
npm install
npm test                          # node --test, 10 केस
node bin/dsh-dev.js --help        # सोर्स से सीधे चलाएँ
npm pack                          # प्रकाशित tarball बनाएँ
```

संरचना:

| पथ | कार्य |
|---|---|
| `bin/dsh-dev.js` | एक्ज़ीक्यूटेबल एंट्री: `main` कॉल करता है और एग्ज़िट कोड सेट करता है |
| `src/dev.js` | कमांड डिस्पैच, उपयोग पाठ, `test`/`submit` आर्ग्युमेंट पार्सिंग |
| `src/host-test.js` | `test` का अलग-थलग कार्यान्वयन |
| `src/submit.js` | `submit` के लिए चेकर पहचान और संगत उपसमुच्चय |
| `src/evidence.js` | `dsh-evidence/1` का निर्माण और रूपांतरण |
| `src/vendor/` | साथ शामिल `entry-validate` चेकर |
| `test/` | `node --test` केस |
| `scripts/gen-readme-assets.py` | हीरो के webp और संरचना का SVG बनाता है (Pillow + CJK फ़ॉन्ट प्रोब) |

चित्र प्रोग्राम द्वारा बनते हैं और दोबारा बनाए जा सकते हैं:

```sh
python scripts/gen-readme-assets.py   # hero-{zh,en}-{light,dark}.webp और flow-v5-{light,dark}.svg लिखता है
```

## संगतता

- DeepSeek Harness: `dsh-v0.3.0-rc.4` (2026-12-18 को सत्यापित)
- Node और रनटाइम आवश्यकताएँ: `package.json#engines` देखें


## परिवार और आभार

यह परियोजना PerryLink की DSH प्लगइन टूलचेन का हिस्सा है (सभी Apache-2.0): `dsh-plugin-start` स्कैफ़ोल्ड संभालता है, `dsh-plugin-ready` प्रीफ़्लाइट, `dsh-plugin-tools` टूलचेन, और `dsh-dev` इन सबको एक प्रवेश-द्वार में समेटता है। अगर यह आपके कुछ कीस्ट्रोक बचाता है, तो **एक स्टार दें** — इससे कोई सुविधा नहीं खुलती, पर अगले प्लगइन लेखक को इसे खोजना आसान हो जाता है।

<details>
<summary>सभी प्लगइन खोलें</summary>

| प्लगइन | स्थिति |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>

## लाइसेंस

[LICENSE](LICENSE) (Apache License 2.0) © 2026 dsh-plugin-dev contributors

<p align="center"><sub>Apache-2.0 · सामुदायिक टूल, DeepSeek से असंबद्ध।</sub></p>
