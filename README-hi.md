# dsh-plugin-dev

संपूर्ण DeepSeek Harness प्लगइन डेवलपर लूप के लिए एक ही कमांड — स्कैफ़ोल्डिंग, स्थिर जाँच और टूलचेन निदान से लेकर पृथक स्मोक टेस्टिंग, प्री-सबमिशन जाँच और अपग्रेड तक।

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-dev?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-dev) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-dev/test.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-dev/actions/workflows/test.yml) [![Node](https://img.shields.io/badge/node-%3E%3D24.9.0-339933?style=flat-square&labelColor=2B3245)](#संगतता) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-dev)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · **हिन्दी** · [कॉन्फ़िगरेशन](docs/configuration.md) · [प्लगइन परिवार](docs/family.md)

<!-- automd:compat -->
**Compatibility**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `>=24.9.0 <25 || >=26.13.1` · License `Apache-2.0` · Last verified `dsh-v0.4.0-rc.1` (2026-12-24)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **3,459** (2026-11-02 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-plugin-dev); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

![dsh-plugin-dev real tool-result card](docs/assets/dsh-plugin-dev-tool-card-2026-12-13.png)

*वास्तविक स्क्रीनशॉट (2026-12-13, `dsh-v0.3.0-rc.1`): DeepSeek Harness Web UI `node bin/dsh-dev.js check` के लिए `bash` टूल कार्ड रेंडर करता हुआ, जो एक स्कैफ़ोल्ड किए गए डेमो प्लगइन पर वास्तविक R1–R18 स्थिर जाँच आउटपुट दिखाता है।*

## अवलोकन

`dsh-plugin-dev` (CLI बाइनरी `dsh-dev`) DeepSeek Harness प्लगइन लेखकों के लिए एक हल्का एकीकृत डिस्पैचर है। यह `new`, `check`, `tools` और `upgrade` को मौजूदा परिवार के टूल को सौंपता है, जबकि स्थानीय रूप से पृथक `DSH_HOME` स्मोक टेस्टिंग (`test`) और पाँच-स्तरीय प्री-सबमिशन सत्यापन (`submit`) का समन्वय करता है। यह शून्य कॉन्फ़िगरेशन फ़ाइलों और बिना किसी स्थायी होस्ट प्रक्रिया के एक स्टैंडअलोन Node CLI है।

सामुदायिक टूल, DeepSeek से संबद्ध नहीं। कैनोनिकल रिपॉजिटरी: [PerryLink/dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev) ([Gitee मिरर](https://gitee.com/perrylink/dsh-plugin-dev))।

## त्वरित शुरुआत

1. वैश्विक रूप से इंस्टॉल करें या सीधे `npx` के साथ चलाएँ:

```sh
npm i -g dsh-plugin-dev
npx dsh-plugin-dev --help
```

2. एक नया प्लगइन स्कैफ़ोल्ड करें और स्थिर जाँच चलाएँ:

```sh
dsh-dev new my-plugin
dsh-dev check ./my-plugin
```

3. पृथक स्मोक टेस्ट और प्री-सबमिशन जाँच चलाएँ:

```sh
dsh-dev test ./my-plugin
dsh-dev submit ./my-plugin
```

## मुख्य क्षमताएँ

- **छह-क्रिया एकीकृत CLI**: एक ही वैश्विक कमांड के तहत `new`, `check`, `tools`, `test`, `submit` और `upgrade` को समेटता है।
- **बंडल किए गए मुख्य उप-टूल**: नियमित npm निर्भरताओं के रूप में `dsh-plugin-start`, `dsh-plugin-ready` और `dsh-plugin-tools` शामिल करता है ताकि एक इंस्टॉल पूरा लूप कवर करे।
- **पृथक `DSH_HOME` स्मोक टेस्टिंग**: `dsh-dev test` आपकी वास्तविक DSH स्थिति को छुए बिना `add`, `dump-config` और `remove` (साथ ही वैकल्पिक `--boot`) चलाने के लिए एक अस्थायी `DSH_HOME` बनाता है।
- **स्तरीकृत प्री-सबमिशन सत्यापन**: जब `DSH_STANDARDS_DIR` स्थानीय `dsh-standards` चेकआउट की ओर इशारा करता है तो `dsh-dev submit` `entry-validate` चलाता है, अन्यथा अंतर्निहित सबसेट पर फ़ॉलबैक करता है।

## यह कैसे काम करता है

![dsh-plugin-dev dispatch tree and exit codes](docs/assets/dsh-plugin-dev-flow-v5-light.svg)

`dsh-dev` CLI तर्कों को दो शाखाओं में रूट करता है: बाईं ओर चार पास-थ्रू डेलिगेशन (`new`, `check`, `tools`, `upgrade`), और दाईं ओर दो स्थानीय रूप से समन्वित वर्कफ़्लो (अस्थायी `DSH_HOME` पर `test` और पाँच-स्तरीय वैलिडेटर लैडर पर `submit`), जो नियतात्मक निकास कोड (`0`, `1`, `2`, `3`) पर अभिसरित होते हैं।

## कमांड, टूल और UI

| कमांड | लक्ष्य | विवरण |
|---|---|---|
| `dsh-dev new` | `dsh-plugin-start` | नया DSH प्लगइन रिपॉजिटरी स्कैफ़ोल्ड करें |
| `dsh-dev check` | `dsh-plugin-ready` | R1–R18 स्थिर अनुपालन जाँच चलाएँ |
| `dsh-dev tools` | `dsh-plugin-tools` | स्थानीय डेवलपर टूलचेन का निरीक्षण और निदान करें |
| `dsh-dev test` | स्थानीय ऑर्केस्ट्रेटर | पृथक `DSH_HOME` में add / dump-config / remove स्मोक टेस्ट चलाएँ (`--boot` वैकल्पिक) |
| `dsh-dev submit` | स्थानीय ऑर्केस्ट्रेटर | प्री-सबमिशन सत्यापन जाँच चलाएँ |
| `dsh-dev upgrade` | `dsh-codemod` | संस्करण अपग्रेड कोडमॉड खोजें और चलाएँ |

## कॉन्फ़िगरेशन

`dsh-plugin-dev` कोई कॉन्फ़िगरेशन फ़ाइल उपयोग नहीं करता और कोई `cordis.patch.yml` पंजीकृत नहीं करता। `DSH_STANDARDS_DIR` जैसे पर्यावरण चर और निकास कोड शब्दार्थ [docs/configuration.md](docs/configuration.md) में प्रलेखित हैं।

## सुरक्षा सीमाएँ, अनुमतियाँ और ज्ञात सीमाएँ

- **केवल स्टैंडअलोन CLI**: DSH प्रोफ़ाइल में माउंट नहीं होता और न ही होस्ट प्रक्रिया में स्थायी रहता है।
- **प्रोफ़ाइल अलगाव**: `dsh-dev test` सख्ती से नव-निर्मित अस्थायी `DSH_HOME` निर्देशिका के भीतर काम करता है।
- **बाहरी टूल पूर्वापेक्षाएँ**: `upgrade` अपेक्षा करता है कि `dsh-codemod` उपलब्ध हो, और `test` के लिए स्थानीय रूप से `dsh` CLI इंस्टॉल होना आवश्यक है।
- **बाइनरी नामकरण**: जानबूझकर `dsh-dev` का उपयोग करता है ताकि यह `dsh-primer` द्वारा प्रदान की गई `dsh-plugin-dev` बाइनरी के साथ बिना टकराव के रह सके।

## संगतता

| आवश्यकता | समर्थित सीमा |
|---|---|
| लक्षित DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0` |
| Node.js | `>=24.9.0 <25 || >=26.13.1` |
| रनटाइम रूप | स्टैंडअलोन Node ESM CLI (`bin/dsh-dev.js`) |

## एक्सटेंशन और उन्नत उपयोग

- **CI गेटिंग**: CI पाइपलाइनों में `npx dsh-plugin-dev check .` और `npx dsh-plugin-dev submit .` चलाएँ और निकास कोड (`0` पास, `1` विफलता, `2` उपयोग त्रुटि, `3` अनुपस्थित बाहरी टूल) पर गेट करें।
- **पूर्ण मानक चेकआउट**: `submit` के दौरान पूर्ण `entry-validate` नियम चलाने के लिए `DSH_STANDARDS_DIR` को स्थानीय `dsh-standards` क्लोन की ओर इंगित करें।
- **प्रोग्रामेटिक API**: कस्टम रिलीज़ ऑटोमेशन स्क्रिप्ट में सीधे `./src/dev.js` इम्पोर्ट करें।

## अक्सर पूछे जाने वाले प्रश्न

**पैकेज का नाम `dsh-plugin-dev` क्यों है जबकि कमांड `dsh-dev` है?**
`dsh-primer` पहले से ही `dsh-plugin-dev` बाइनरी प्रदान करता है; `dsh-dev` उपलब्ध कराने से टकराव टलता है और रोज़मर्रा के कमांड छोटे रहते हैं।

**क्या मुझे `dsh-plugin-dev` को DSH प्रोफ़ाइल में जोड़ना होगा?**
नहीं। इसे `npm i -g dsh-plugin-dev` से वैश्विक रूप से इंस्टॉल करें या `npx` से चलाएँ।

**क्या `dsh-dev test` मेरे व्यक्तिगत DSH प्रोफ़ाइल को संशोधित करता है?**
नहीं। प्रत्येक रन एक नए अस्थायी `DSH_HOME` के भीतर `add`, `dump-config` और `remove` को अलग रखता है।

## इकोसिस्टम और अंतरसंचालनीयता

`dsh-plugin-dev` PerryLink प्लगइन टूलचेन के लिए एकीकृत CLI प्रवेश बिंदु के रूप में कार्य करता है, जो [dsh-plugin-tools](https://github.com/PerryLink/dsh-plugin-tools), [dsh-codemod](https://github.com/PerryLink/dsh-codemod), [dsh-primer](https://github.com/PerryLink/dsh-primer), और [dsh-scaffold](https://github.com/PerryLink/dsh-scaffold) को जोड़ता है। [docs/family.md](docs/family.md) में पूर्ण 99-प्लगइन कैटलॉग ब्राउज़ करें।

## विकास और लाइसेंस

```sh
pnpm install
pnpm test
pnpm run coverage
```

[Apache-2.0](LICENSE) के तहत लाइसेंस प्राप्त। [GitHub Issues](https://github.com/PerryLink/dsh-plugin-dev/issues) पर समस्याओं की रिपोर्ट करें।

<!-- automd:footer -->
Maintained by [PerryLink](https://github.com/PerryLink) · [dsh-plugin-dev](https://github.com/PerryLink/dsh-plugin-dev)
<!-- /automd:footer -->
