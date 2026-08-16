const countries = [
  {
    code: "af",
    name: "Afghanistan",
    continent: "Asia",
    population: 37172386,
    flag: "flags/af.svg",
  },
  //   {
  //     code: "ax",
  //     name: "Aland Islands",
  //     continent: "Europe",
  //     population: 30500,
  //     flag: "flags/ax.svg",
  //   },
  {
    code: "al",
    name: "Albania",
    continent: "Europe",
    population: 2866376,
    flag: "flags/al.svg",
  },
  {
    code: "dz",
    name: "Algeria",
    continent: "Africa",
    population: 42228429,
    flag: "flags/dz.svg",
  },
  {
    code: "as",
    name: "American Samoa",
    continent: "Oceania",
    population: 55465,
    flag: "flags/as.svg",
  },
  {
    code: "ad",
    name: "Andorra",
    continent: "Europe",
    population: 77006,
    flag: "flags/ad.svg",
  },
  {
    code: "ao",
    name: "Angola",
    continent: "Africa",
    population: 30809762,
    flag: "flags/ao.svg",
  },
  //   {
  //     code: "ai",
  //     name: "Anguilla",
  //     continent: "North America",
  //     population: 15094,
  //     flag: "flags/ai.svg",
  //   },
  // {
  //   code: "ag",
  //   name: "Antigua and Barbuda",
  //   continent: "North America",
  //   population: 96286,
  //   flag: "flags/ag.svg",
  // },
  {
    code: "ar",
    name: "Argentina",
    continent: "South America",
    population: 44494502,
    flag: "flags/ar.svg",
  },
  {
    code: "am",
    name: "Armenia",
    continent: "Asia",
    population: 2951776,
    flag: "flags/am.svg",
  },
  {
    code: "aw",
    name: "Aruba",
    continent: "South America",
    population: 105845,
    flag: "flags/aw.svg",
  },
  {
    code: "au",
    name: "Australia",
    continent: "Oceania",
    population: 24982688,
    flag: "flags/au.svg",
  },
  {
    code: "at",
    name: "Austria",
    continent: "Europe",
    population: 8840521,
    flag: "flags/at.svg",
  },
  {
    code: "az",
    name: "Azerbaijan",
    continent: "Asia",
    population: 9939800,
    flag: "flags/az.svg",
  },
  {
    code: "bs",
    name: "Bahamas",
    continent: "North America",
    population: 385640,
    flag: "flags/bs.svg",
  },
  {
    code: "bh",
    name: "Bahrain",
    continent: "Asia",
    population: 1569439,
    flag: "flags/bh.svg",
  },
  {
    code: "bd",
    name: "Bangladesh",
    continent: "Asia",
    population: 161356039,
    flag: "flags/bd.svg",
  },
  {
    code: "bb",
    name: "Barbados",
    continent: "North America",
    population: 286641,
    flag: "flags/bb.svg",
  },
  {
    code: "by",
    name: "Belarus",
    continent: "Europe",
    population: 9483499,
    flag: "flags/by.svg",
  },
  {
    code: "be",
    name: "Belgium",
    continent: "Europe",
    population: 11433256,
    flag: "flags/be.svg",
  },
  // {
  //   code: "bz",
  //   name: "Belize",
  //   continent: "North America",
  //   population: 383071,
  //   flag: "flags/bz.svg",
  // },
  {
    code: "bj",
    name: "Benin",
    continent: "Africa",
    population: 11485048,
    flag: "flags/bj.svg",
  },
  {
    code: "bm",
    name: "Bermuda",
    continent: "North America",
    population: 63973,
    flag: "flags/bm.svg",
  },
  {
    code: "bt",
    name: "Bhutan",
    continent: "Asia",
    population: 754394,
    flag: "flags/bt.svg",
  },
  {
    code: "bo",
    name: "Bolivia",
    continent: "South America",
    population: 11353142,
    flag: "flags/bo.svg",
  },
  //   {
  //     code: "bq",
  //     name: "Bonaire, Sint Eustatius and Saba",
  //     continent: "South America",
  //     population: 26200,
  //     flag: "flags/bq.svg",
  //   },
  {
    code: "ba",
    name: "Bosnia and Herzegovina",
    continent: "Europe",
    population: 3323929,
    flag: "flags/ba.svg",
  },
  {
    code: "bw",
    name: "Botswana",
    continent: "Africa",
    population: 2254126,
    flag: "flags/bw.svg",
  },
  {
    code: "br",
    name: "Brazil",
    continent: "South America",
    population: 209469333,
    flag: "flags/br.svg",
  },
  //   {
  //     code: "io",
  //     name: "British Indian Ocean Territory",
  //     continent: "Asia",
  //     population: 0,
  //     flag: "flags/io.svg",
  //   },
  {
    code: "bn",
    name: "Brunei Darussalam",
    continent: "Asia",
    population: 428962,
    flag: "flags/bn.svg",
  },
  {
    code: "bg",
    name: "Bulgaria",
    continent: "Europe",
    population: 7025037,
    flag: "flags/bg.svg",
  },
  {
    code: "bf",
    name: "Burkina Faso",
    continent: "Africa",
    population: 19751535,
    flag: "flags/bf.svg",
  },
  {
    code: "bi",
    name: "Burundi",
    continent: "Africa",
    population: 11175378,
    flag: "flags/bi.svg",
  },
  {
    code: "cv",
    name: "Cabo Verde",
    continent: "Africa",
    population: 555987,
    flag: "flags/cv.svg",
  },
  {
    code: "kh",
    name: "Cambodia",
    continent: "Asia",
    population: 16249798,
    flag: "flags/kh.svg",
  },
  {
    code: "cm",
    name: "Cameroon",
    continent: "Africa",
    population: 25216237,
    flag: "flags/cm.svg",
  },
  {
    code: "ca",
    name: "Canada",
    continent: "North America",
    population: 37057765,
    flag: "flags/ca.svg",
  },
  //   {
  //     code: "ky",
  //     name: "Cayman Islands",
  //     continent: "North America",
  //     population: 64174,
  //     flag: "flags/ky.svg",
  //   },
  {
    code: "cf",
    name: "Central African Republic",
    continent: "Africa",
    population: 4666377,
    flag: "flags/cf.svg",
  },
  {
    code: "td",
    name: "Chad",
    continent: "Africa",
    population: 15477751,
    flag: "flags/td.svg",
  },
  {
    code: "cl",
    name: "Chile",
    continent: "South America",
    population: 18729160,
    flag: "flags/cl.svg",
  },
  {
    code: "cn",
    name: "China",
    continent: "Asia",
    population: 1392730000,
    flag: "flags/cn.svg",
  },
  {
    code: "cx",
    name: "Christmas Island",
    continent: "Asia",
    population: 1402,
    flag: "flags/cx.svg",
  },
  //   {
  //     code: "cc",
  //     name: "Cocos (Keeling) Islands",
  //     continent: "Asia",
  //     population: 596,
  //     flag: "flags/cc.svg",
  //   },
  {
    code: "co",
    name: "Colombia",
    continent: "South America",
    population: 49648685,
    flag: "flags/co.svg",
  },
  //   {
  //     code: "km",
  //     name: "Comoros",
  //     continent: "Africa",
  //     population: 832322,
  //     flag: "flags/km.svg",
  //   },
  //   {
  //     code: "ck",
  //     name: "Cook Islands",
  //     continent: "Oceania",
  //     population: 17379,
  //     flag: "flags/ck.svg",
  //   },
  {
    code: "cr",
    name: "Costa Rica",
    continent: "North America",
    population: 4999441,
    flag: "flags/cr.svg",
  },
  {
    code: "hr",
    name: "Croatia",
    continent: "Europe",
    population: 4087843,
    flag: "flags/hr.svg",
  },
  {
    code: "cu",
    name: "Cuba",
    continent: "North America",
    population: 11338138,
    flag: "flags/cu.svg",
  },
  {
    code: "cw",
    name: "Curaçao",
    continent: "South America",
    population: 150000,
    flag: "flags/cw.svg",
  },
  {
    code: "cy",
    name: "Cyprus",
    continent: "Europe",
    population: 1189265,
    flag: "flags/cy.svg",
  },
  {
    code: "cz",
    name: "Czech Republic",
    continent: "Europe",
    population: 10629928,
    flag: "flags/cz.svg",
  },
  {
    code: "ci",
    name: "Côte d'Ivoire",
    continent: "Africa",
    population: 25069229,
    flag: "flags/ci.svg",
  },
  {
    code: "cd",
    name: "Democratic Republic of the Congo",
    continent: "Africa",
    population: 99000000,
    flag: "flags/cd.svg",
  },
  {
    code: "dk",
    name: "Denmark",
    continent: "Europe",
    population: 5793636,
    flag: "flags/dk.svg",
  },
  {
    code: "dj",
    name: "Djibouti",
    continent: "Africa",
    population: 958920,
    flag: "flags/dj.svg",
  },
  // {
  //   code: "dm",
  //   name: "Dominica",
  //   continent: "North America",
  //   population: 71625,
  //   flag: "flags/dm.svg",
  // },
  {
    code: "do",
    name: "Dominican Republic",
    continent: "North America",
    population: 10627165,
    flag: "flags/do.svg",
  },
  {
    code: "ec",
    name: "Ecuador",
    continent: "South America",
    population: 17084357,
    flag: "flags/ec.svg",
  },
  {
    code: "eg",
    name: "Egypt",
    continent: "Africa",
    population: 98423595,
    flag: "flags/eg.svg",
  },
  {
    code: "sv",
    name: "El Salvador",
    continent: "North America",
    population: 6420744,
    flag: "flags/sv.svg",
  },
  //   {
  //     code: "gq",
  //     name: "Equatorial Guinea",
  //     continent: "Africa",
  //     population: 1308974,
  //     flag: "flags/gq.svg",
  //   },
  {
    code: "er",
    name: "Eritrea",
    continent: "Africa",
    population: 6213972,
    flag: "flags/er.svg",
  },
  {
    code: "ee",
    name: "Estonia",
    continent: "Europe",
    population: 1321977,
    flag: "flags/ee.svg",
  },
  {
    code: "sz",
    name: "Eswatini",
    continent: "Africa",
    population: 1136191,
    flag: "flags/sz.svg",
  },
  {
    code: "et",
    name: "Ethiopia",
    continent: "Africa",
    population: 109224559,
    flag: "flags/et.svg",
  },
  {
    code: "fk",
    name: "Falkland Islands",
    continent: "South America",
    population: 2840,
    flag: "flags/fk.svg",
  },
  // {
  //   code: "fo",
  //   name: "Faroe Islands",
  //   continent: "Europe",
  //   population: 48497,
  //   flag: "flags/fo.svg",
  // },
  //   {
  //     code: "fm",
  //     name: "Federated States of Micronesia",
  //     continent: "Oceania",
  //     population: 113000,
  //     flag: "flags/fm.svg",
  //   },
  {
    code: "fj",
    name: "Fiji",
    continent: "Oceania",
    population: 936000,
    flag: "flags/fj.svg",
  },
  {
    code: "fi",
    name: "Finland",
    continent: "Europe",
    population: 5515525,
    flag: "flags/fi.svg",
  },
  {
    code: "fr",
    name: "France",
    continent: "Europe",
    population: 66977107,
    flag: "flags/fr.svg",
  },
  //   {
  //     code: "gf",
  //     name: "French Guiana",
  //     continent: "South America",
  //     population: 290691,
  //     flag: "flags/gf.svg",
  //   },
  //   {
  //     code: "pf",
  //     name: "French Polynesia",
  //     continent: "Oceania",
  //     population: 277679,
  //     flag: "flags/pf.svg",
  //   },
  // {
  //   code: "tf",
  //   name: "French Southern Territories",
  //   continent: "Africa",
  //   population: 0,
  //   flag: "flags/tf.svg",
  // },
  {
    code: "ga",
    name: "Gabon",
    continent: "Africa",
    population: 2119275,
    flag: "flags/ga.svg",
  },
  {
    code: "gm",
    name: "Gambia",
    continent: "Africa",
    population: 2280102,
    flag: "flags/gm.svg",
  },
  {
    code: "ge",
    name: "Georgia",
    continent: "Asia",
    population: 3726549,
    flag: "flags/ge.svg",
  },
  {
    code: "de",
    name: "Germany",
    continent: "Europe",
    population: 82905782,
    flag: "flags/de.svg",
  },
  {
    code: "gh",
    name: "Ghana",
    continent: "Africa",
    population: 29767108,
    flag: "flags/gh.svg",
  },
  {
    code: "gi",
    name: "Gibraltar",
    continent: "Europe",
    population: 33718,
    flag: "flags/gi.svg",
  },
  {
    code: "gr",
    name: "Greece",
    continent: "Europe",
    population: 10731726,
    flag: "flags/gr.svg",
  },
  {
    code: "gl",
    name: "Greenland",
    continent: "North America",
    population: 56025,
    flag: "flags/gl.svg",
  },
  {
    code: "gd",
    name: "Grenada",
    continent: "North America",
    population: 111454,
    flag: "flags/gd.svg",
  },
  //   {
  //     code: "gp",
  //     name: "Guadeloupe",
  //     continent: "North America",
  //     population: 395700,
  //     flag: "flags/gp.svg",
  //   },
  {
    code: "gu",
    name: "Guam",
    continent: "Oceania",
    population: 165768,
    flag: "flags/gu.svg",
  },
  {
    code: "gt",
    name: "Guatemala",
    continent: "North America",
    population: 17247807,
    flag: "flags/gt.svg",
  },
  {
    code: "gg",
    name: "Guernsey",
    continent: "Europe",
    population: 63000,
    flag: "flags/gg.svg",
  },
  {
    code: "gn",
    name: "Guinea",
    continent: "Africa",
    population: 12414318,
    flag: "flags/gn.svg",
  },
  {
    code: "gw",
    name: "Guinea-Bissau",
    continent: "Africa",
    population: 1874309,
    flag: "flags/gw.svg",
  },
  {
    code: "gy",
    name: "Guyana",
    continent: "South America",
    population: 779004,
    flag: "flags/gy.svg",
  },
  {
    code: "ht",
    name: "Haiti",
    continent: "North America",
    population: 11123176,
    flag: "flags/ht.svg",
  },
  {
    code: "va",
    name: "vatican city",
    continent: "Europe",
    population: 800,
    flag: "flags/va.svg",
  },
  {
    code: "hn",
    name: "Honduras",
    continent: "North America",
    population: 9587522,
    flag: "flags/hn.svg",
  },
  {
    code: "hk",
    name: "Hong Kong",
    continent: "Asia",
    population: 7451000,
    flag: "flags/hk.svg",
  },
  {
    code: "hu",
    name: "Hungary",
    continent: "Europe",
    population: 9775564,
    flag: "flags/hu.svg",
  },
  {
    code: "is",
    name: "Iceland",
    continent: "Europe",
    population: 352721,
    flag: "flags/is.svg",
  },
  {
    code: "in",
    name: "India",
    continent: "Asia",
    population: 1352617328,
    flag: "flags/in.svg",
  },
  {
    code: "id",
    name: "Indonesia",
    continent: "Asia",
    population: 267663435,
    flag: "flags/id.svg",
  },
  //   {
  //     code: "ir",
  //     name: "Iran",
  //     continent: "Asia",
  //     population: 81800269,
  //     flag: "flags/ir.svg",
  //   },
  {
    code: "iq",
    name: "Iraq",
    continent: "Asia",
    population: 38433600,
    flag: "flags/iq.svg",
  },
  {
    code: "ie",
    name: "Ireland",
    continent: "Europe",
    population: 4867309,
    flag: "flags/ie.svg",
  },
  {
    code: "im",
    name: "Isle of Man",
    continent: "Europe",
    population: 84000,
    flag: "flags/im.svg",
  },
  {
    code: "it",
    name: "Italy",
    continent: "Europe",
    population: 60421760,
    flag: "flags/it.svg",
  },
  {
    code: "jm",
    name: "Jamaica",
    continent: "North America",
    population: 2934855,
    flag: "flags/jm.svg",
  },
  {
    code: "jp",
    name: "Japan",
    continent: "Asia",
    population: 126529100,
    flag: "flags/jp.svg",
  },
  {
    code: "je",
    name: "Jersey",
    continent: "Europe",
    population: 103000,
    flag: "flags/je.svg",
  },
  {
    code: "jo",
    name: "Jordan",
    continent: "Asia",
    population: 9956011,
    flag: "flags/jo.svg",
  },
  {
    code: "kz",
    name: "Kazakhstan",
    continent: "Asia",
    population: 18272430,
    flag: "flags/kz.svg",
  },
  {
    code: "ke",
    name: "Kenya",
    continent: "Africa",
    population: 51393010,
    flag: "flags/ke.svg",
  },
  //   {
  //     code: "ki",
  //     name: "Kiribati",
  //     continent: "Oceania",
  //     population: 115847,
  //     flag: "flags/ki.svg",
  //   },
  {
    code: "kw",
    name: "Kuwait",
    continent: "Asia",
    population: 4137309,
    flag: "flags/kw.svg",
  },
  {
    code: "kg",
    name: "Kyrgyzstan",
    continent: "Asia",
    population: 6322800,
    flag: "flags/kg.svg",
  },
  {
    code: "la",
    name: "Laos",
    continent: "Asia",
    population: 7061507,
    flag: "flags/la.svg",
  },
  {
    code: "lv",
    name: "Latvia",
    continent: "Europe",
    population: 1927174,
    flag: "flags/lv.svg",
  },
  {
    code: "lb",
    name: "Lebanon",
    continent: "Asia",
    population: 6848925,
    flag: "flags/lb.svg",
  },
  {
    code: "ls",
    name: "Lesotho",
    continent: "Africa",
    population: 2108132,
    flag: "flags/ls.svg",
  },
  {
    code: "lr",
    name: "Liberia",
    continent: "Africa",
    population: 4818977,
    flag: "flags/lr.svg",
  },
  {
    code: "ly",
    name: "Libya",
    continent: "Africa",
    population: 6678567,
    flag: "flags/ly.svg",
  },
  {
    code: "li",
    name: "Liechtenstein",
    continent: "Europe",
    population: 37910,
    flag: "flags/li.svg",
  },
  {
    code: "lt",
    name: "Lithuania",
    continent: "Europe",
    population: 2801543,
    flag: "flags/lt.svg",
  },
  {
    code: "lu",
    name: "Luxembourg",
    continent: "Europe",
    population: 607950,
    flag: "flags/lu.svg",
  },
  {
    code: "mo",
    name: "Macau",
    continent: "Asia",
    population: 700000,
    flag: "flags/mo.svg",
  },
  {
    code: "mg",
    name: "Madagascar",
    continent: "Africa",
    population: 26262368,
    flag: "flags/mg.svg",
  },
  {
    code: "mw",
    name: "Malawi",
    continent: "Africa",
    population: 18143315,
    flag: "flags/mw.svg",
  },
  {
    code: "my",
    name: "Malaysia",
    continent: "Asia",
    population: 31528585,
    flag: "flags/my.svg",
  },
  {
    code: "mv",
    name: "Maldives",
    continent: "Asia",
    population: 515696,
    flag: "flags/mv.svg",
  },
  {
    code: "ml",
    name: "Mali",
    continent: "Africa",
    population: 19077690,
    flag: "flags/ml.svg",
  },
  {
    code: "mt",
    name: "Malta",
    continent: "Europe",
    population: 484630,
    flag: "flags/mt.svg",
  },
  //   {
  //     code: "mh",
  //     name: "Marshall Islands",
  //     continent: "Oceania",
  //     population: 58413,
  //     flag: "flags/mh.svg",
  //   },
  {
    code: "mq",
    name: "Martinique",
    continent: "North America",
    population: 376480,
    flag: "flags/mq.svg",
  },
  {
    code: "mr",
    name: "Mauritania",
    continent: "Africa",
    population: 4403319,
    flag: "flags/mr.svg",
  },
  //   {
  //     code: "mu",
  //     name: "Mauritius",
  //     continent: "Africa",
  //     population: 1265303,
  //     flag: "flags/mu.svg",
  //   },
  //   {
  //     code: "yt",
  //     name: "Mayotte",
  //     continent: "Africa",
  //     population: 270372,
  //     flag: "flags/yt.svg",
  //   },
  {
    code: "mx",
    name: "Mexico",
    continent: "North America",
    population: 126190788,
    flag: "flags/mx.svg",
  },
  {
    code: "md",
    name: "Moldova",
    continent: "Europe",
    population: 2706049,
    flag: "flags/md.svg",
  },
  {
    code: "mc",
    name: "Monaco",
    continent: "Europe",
    population: 38682,
    flag: "flags/mc.svg",
  },
  {
    code: "mn",
    name: "Mongolia",
    continent: "Asia",
    population: 3170208,
    flag: "flags/mn.svg",
  },
  {
    code: "me",
    name: "Montenegro",
    continent: "Europe",
    population: 631219,
    flag: "flags/me.svg",
  },
  // {
  //   code: "ms",
  //   name: "Montserrat",
  //   continent: "North America",
  //   population: 5900,
  //   flag: "flags/ms.svg",
  // },
  {
    code: "ma",
    name: "Morocco",
    continent: "Africa",
    population: 36029138,
    flag: "flags/ma.svg",
  },
  {
    code: "mz",
    name: "Mozambique",
    continent: "Africa",
    population: 29495962,
    flag: "flags/mz.svg",
  },
  {
    code: "mm",
    name: "Myanmar",
    continent: "Asia",
    population: 53708395,
    flag: "flags/mm.svg",
  },
  {
    code: "na",
    name: "Namibia",
    continent: "Africa",
    population: 2448255,
    flag: "flags/na.svg",
  },
  {
    code: "nr",
    name: "Nauru",
    continent: "Oceania",
    population: 12704,
    flag: "flags/nr.svg",
  },
  {
    code: "np",
    name: "Nepal",
    continent: "Asia",
    population: 28087871,
    flag: "flags/np.svg",
  },
  {
    code: "nl",
    name: "Netherlands",
    continent: "Europe",
    population: 17231624,
    flag: "flags/nl.svg",
  },
  //   {
  //     code: "nc",
  //     name: "New Caledonia",
  //     continent: "Oceania",
  //     population: 284060,
  //     flag: "flags/nc.svg",
  //   },
  {
    code: "nz",
    name: "New Zealand",
    continent: "Oceania",
    population: 4841000,
    flag: "flags/nz.svg",
  },
  {
    code: "ni",
    name: "Nicaragua",
    continent: "North America",
    population: 6465513,
    flag: "flags/ni.svg",
  },
  {
    code: "ne",
    name: "Niger",
    continent: "Africa",
    population: 22442948,
    flag: "flags/ne.svg",
  },
  {
    code: "ng",
    name: "Nigeria",
    continent: "Africa",
    population: 195874740,
    flag: "flags/ng.svg",
  },
  // {
  //   code: "nu",
  //   name: "Niue",
  //   continent: "Oceania",
  //   population: 1624,
  //   flag: "flags/nu.svg",
  // },
  //   {
  //     code: "nf",
  //     name: "Norfolk Island",
  //     continent: "Oceania",
  //     population: 2169,
  //     flag: "flags/nf.svg",
  //   },
  {
    code: "kp",
    name: "North Korea",
    continent: "Asia",
    population: 25549819,
    flag: "flags/kp.svg",
  },
  {
    code: "mk",
    name: "North Macedonia",
    continent: "Europe",
    population: 2084367,
    flag: "flags/mk.svg",
  },
  //   {
  //     code: "mp",
  //     name: "Northern Mariana Islands",
  //     continent: "Oceania",
  //     population: 56882,
  //     flag: "flags/mp.svg",
  //   },
  {
    code: "no",
    name: "Norway",
    continent: "Europe",
    population: 5311916,
    flag: "flags/no.svg",
  },
  {
    code: "om",
    name: "Oman",
    continent: "Asia",
    population: 4829483,
    flag: "flags/om.svg",
  },
  {
    code: "pk",
    name: "Pakistan",
    continent: "Asia",
    population: 212215030,
    flag: "flags/pk.svg",
  },
  {
    code: "pw",
    name: "Palau",
    continent: "Oceania",
    population: 17907,
    flag: "flags/pw.svg",
  },
  {
    code: "pa",
    name: "Panama",
    continent: "North America",
    population: 4176873,
    flag: "flags/pa.svg",
  },
  {
    code: "pg",
    name: "Papua New Guinea",
    continent: "Oceania",
    population: 8606316,
    flag: "flags/pg.svg",
  },
  {
    code: "py",
    name: "Paraguay",
    continent: "South America",
    population: 6956071,
    flag: "flags/py.svg",
  },
  {
    code: "pe",
    name: "Peru",
    continent: "South America",
    population: 31989256,
    flag: "flags/pe.svg",
  },
  {
    code: "ph",
    name: "Philippines",
    continent: "Asia",
    population: 106651922,
    flag: "flags/ph.svg",
  },
  //   {
  //     code: "pn",
  //     name: "Pitcairn",
  //     continent: "Oceania",
  //     population: 67,
  //     flag: "flags/pn.svg",
  //   },
  {
    code: "pl",
    name: "Poland",
    continent: "Europe",
    population: 37974750,
    flag: "flags/pl.svg",
  },
  {
    code: "pt",
    name: "Portugal",
    continent: "Europe",
    population: 10283822,
    flag: "flags/pt.svg",
  },
  {
    code: "pr",
    name: "Puerto Rico",
    continent: "North America",
    population: 3195153,
    flag: "flags/pr.svg",
  },
  {
    code: "qa",
    name: "Qatar",
    continent: "Asia",
    population: 2781677,
    flag: "flags/qa.svg",
  },
  {
    code: "cg",
    name: "Republic of the Congo",
    continent: "Africa",
    population: 5800000,
    flag: "flags/cg.svg",
  },
  {
    code: "ro",
    name: "Romania",
    continent: "Europe",
    population: 19466145,
    flag: "flags/ro.svg",
  },
  {
    code: "ru",
    name: "Russia",
    continent: "Europe",
    population: 144478050,
    flag: "flags/ru.svg",
  },
  {
    code: "rw",
    name: "Rwanda",
    continent: "Africa",
    population: 12301939,
    flag: "flags/rw.svg",
  },
  //   {
  //     code: "re",
  //     name: "Réunion",
  //     continent: "Africa",
  //     population: 859959,
  //     flag: "flags/re.svg",
  //   },
  //   {
  //     code: "bl",
  //     name: "Saint Barthélemy",
  //     continent: "North America",
  //     population: 10000,
  //     flag: "flags/bl.svg",
  //   },
  //   {
  //     code: "sh",
  //     name: "Saint Helena, Ascension and Tristan da Cunha",
  //     continent: "Africa",
  //     population: 6600,
  //     flag: "flags/sh.svg",
  //   },
  //   {
  //     code: "kn",
  //     name: "Saint Kitts and Nevis",
  //     continent: "North America",
  //     population: 52441,
  //     flag: "flags/kn.svg",
  //   },
  {
    code: "lc",
    name: "Saint Lucia",
    continent: "North America",
    population: 181889,
    flag: "flags/lc.svg",
  },
  //   {
  //     code: "mf",
  //     name: "Saint Martin",
  //     continent: "North America",
  //     population: 32000,
  //     flag: "flags/mf.svg",
  //   },
  //   {
  //     code: "pm",
  //     name: "Saint Pierre and Miquelon",
  //     continent: "North America",
  //     population: 5888,
  //     flag: "flags/pm.svg",
  //   },
  //   {
  //     code: "vc",
  //     name: "Saint Vincent and the Grenadines",
  //     continent: "North America",
  //     population: 110210,
  //     flag: "flags/vc.svg",
  //   },
  {
    code: "ws",
    name: "Samoa",
    continent: "Oceania",
    population: 196130,
    flag: "flags/ws.svg",
  },
  {
    code: "sm",
    name: "San Marino",
    continent: "Europe",
    population: 33785,
    flag: "flags/sm.svg",
  },
  //   {
  //     code: "st",
  //     name: "Sao Tome and Principe",
  //     continent: "Africa",
  //     population: 211028,
  //     flag: "flags/st.svg",
  //   },
  {
    code: "sa",
    name: "Saudi Arabia",
    continent: "Asia",
    population: 33699947,
    flag: "flags/sa.svg",
  },
  {
    code: "sn",
    name: "Senegal",
    continent: "Africa",
    population: 15854360,
    flag: "flags/sn.svg",
  },
  {
    code: "rs",
    name: "Serbia",
    continent: "Europe",
    population: 6963764,
    flag: "flags/rs.svg",
  },
  {
    code: "sc",
    name: "Seychelles",
    continent: "Africa",
    population: 96762,
    flag: "flags/sc.svg",
  },
  {
    code: "sl",
    name: "Sierra Leone",
    continent: "Africa",
    population: 7650154,
    flag: "flags/sl.svg",
  },
  {
    code: "sg",
    name: "Singapore",
    continent: "Asia",
    population: 5638676,
    flag: "flags/sg.svg",
  },
  {
    code: "sx",
    name: "Sint Maarten",
    continent: "North America",
    population: 44000,
    flag: "flags/sx.svg",
  },
  {
    code: "sk",
    name: "Slovakia",
    continent: "Europe",
    population: 5446771,
    flag: "flags/sk.svg",
  },
  {
    code: "si",
    name: "Slovenia",
    continent: "Europe",
    population: 2073894,
    flag: "flags/si.svg",
  },
  // {
  //   code: "sb",
  //   name: "Solomon Islands",
  //   continent: "Oceania",
  //   population: 652858,
  //   flag: "flags/sb.svg",
  // },
  {
    code: "so",
    name: "Somalia",
    continent: "Africa",
    population: 15008154,
    flag: "flags/so.svg",
  },
  {
    code: "za",
    name: "South Africa",
    continent: "Africa",
    population: 57779622,
    flag: "flags/za.svg",
  },
  //   {
  //     code: "gs",
  //     name: "South Georgia and the South Sandwich Islands",
  //     continent: "Antarctica",
  //     population: 30,
  //     flag: "flags/gs.svg",
  //   },
  {
    code: "kr",
    name: "South Korea",
    continent: "Asia",
    population: 51606633,
    flag: "flags/kr.svg",
  },
  {
    code: "ss",
    name: "South Sudan",
    continent: "Africa",
    population: 10975920,
    flag: "flags/ss.svg",
  },
  {
    code: "es",
    name: "Spain",
    continent: "Europe",
    population: 46796540,
    flag: "flags/es.svg",
  },
  {
    code: "lk",
    name: "Sri Lanka",
    continent: "Asia",
    population: 21670000,
    flag: "flags/lk.svg",
  },
  {
    code: "ps",
    name: "Palestine",
    continent: "Asia",
    population: 5400000,
    flag: "flags/ps.svg",
  },
  {
    code: "sd",
    name: "Sudan",
    continent: "Africa",
    population: 41801533,
    flag: "flags/sd.svg",
  },
  {
    code: "sr",
    name: "Suriname",
    continent: "South America",
    population: 575991,
    flag: "flags/sr.svg",
  },
  //   {
  //     code: "sj",
  //     name: "Svalbard and Jan Mayen",
  //     continent: "Europe",
  //     population: 2572,
  //     flag: "flags/sj.svg",
  //   },
  {
    code: "se",
    name: "Sweden",
    continent: "Europe",
    population: 10175214,
    flag: "flags/se.svg",
  },
  {
    code: "ch",
    name: "Switzerland",
    continent: "Europe",
    population: 8513227,
    flag: "flags/ch.svg",
  },
  {
    code: "sy",
    name: "Syria",
    continent: "Asia",
    population: 16906283,
    flag: "flags/sy.svg",
  },
  {
    code: "tw",
    name: "Taiwan",
    continent: "Asia",
    population: 23500000,
    flag: "flags/tw.svg",
  },
  {
    code: "tj",
    name: "Tajikistan",
    continent: "Asia",
    population: 9100837,
    flag: "flags/tj.svg",
  },
  {
    code: "tz",
    name: "Tanzania",
    continent: "Africa",
    population: 56318348,
    flag: "flags/tz.svg",
  },
  {
    code: "th",
    name: "Thailand",
    continent: "Asia",
    population: 69428524,
    flag: "flags/th.svg",
  },
  {
    code: "tl",
    name: "Timor-Leste",
    continent: "Asia",
    population: 1300000,
    flag: "flags/tl.svg",
  },
  {
    code: "tg",
    name: "Togo",
    continent: "Africa",
    population: 7889094,
    flag: "flags/tg.svg",
  },
  //   {
  //     code: "tk",
  //     name: "Tokelau",
  //     continent: "Oceania",
  //     population: 1411,
  //     flag: "flags/tk.svg",
  //   },
  {
    code: "to",
    name: "Tonga",
    continent: "Oceania",
    population: 103197,
    flag: "flags/to.svg",
  },
  {
    code: "tt",
    name: "Trinidad and Tobago",
    continent: "South America",
    population: 1389858,
    flag: "flags/tt.svg",
  },
  {
    code: "tn",
    name: "Tunisia",
    continent: "Africa",
    population: 11565204,
    flag: "flags/tn.svg",
  },
  {
    code: "tm",
    name: "Turkmenistan",
    continent: "Asia",
    population: 5850908,
    flag: "flags/tm.svg",
  },
  //   {
  //     code: "tc",
  //     name: "Turks and Caicos Islands",
  //     continent: "North America",
  //     population: 37665,
  //     flag: "flags/tc.svg",
  //   },
  //   {
  //     code: "tv",
  //     name: "Tuvalu",
  //     continent: "Oceania",
  //     population: 11508,
  //     flag: "flags/tv.svg",
  //   },
  {
    code: "tr",
    name: "Turkiye",
    continent: "Asia",
    population: 82319724,
    flag: "flags/tr.svg",
  },
  {
    code: "ug",
    name: "Uganda",
    continent: "Africa",
    population: 42723139,
    flag: "flags/ug.svg",
  },
  {
    code: "ua",
    name: "Ukraine",
    continent: "Europe",
    population: 44622516,
    flag: "flags/ua.svg",
  },
  {
    code: "ae",
    name: "United Arab Emirates",
    continent: "Asia",
    population: 9630959,
    flag: "flags/ae.svg",
  },
  {
    code: "gb",
    name: "United Kingdom",
    continent: "Europe",
    population: 66460344,
    flag: "flags/gb.svg",
  },
  //   {
  //     code: "um",
  //     name: "United States Minor Outlying Islands",
  //     continent: "North America",
  //     population: 300,
  //     flag: "flags/um.svg",
  //   },
  {
    code: "us",
    name: "United States of America",
    continent: "North America",
    population: 326687501,
    flag: "flags/us.svg",
  },
  {
    code: "uy",
    name: "Uruguay",
    continent: "South America",
    population: 3449299,
    flag: "flags/uy.svg",
  },
  {
    code: "uz",
    name: "Uzbekistan",
    continent: "Asia",
    population: 32955400,
    flag: "flags/uz.svg",
  },
  //   {
  //     code: "vu",
  //     name: "Vanuatu",
  //     continent: "Oceania",
  //     population: 292680,
  //     flag: "flags/vu.svg",
  //   },
  {
    code: "ve",
    name: "Venezuela",
    continent: "South America",
    population: 28870195,
    flag: "flags/ve.svg",
  },
  {
    code: "vn",
    name: "Vietnam",
    continent: "Asia",
    population: 95540395,
    flag: "flags/vn.svg",
  },
  {
    code: "vg",
    name: "Virgin Islands (British)",
    continent: "North America",
    population: 31000,
    flag: "flags/vg.svg",
  },
  {
    code: "vi",
    name: "Virgin Islands (U.S.)",
    continent: "North America",
    population: 87000,
    flag: "flags/vi.svg",
  },
  // {
  //   code: "wf",
  //   name: "Wallis and Futuna",
  //   continent: "Oceania",
  //   population: 15289,
  //   flag: "flags/wf.svg",
  // },
  {
    code: "eh",
    name: "Western Sahara",
    continent: "Africa",
    population: 652271,
    flag: "flags/eh.svg",
  },
  {
    code: "ye",
    name: "Yemen",
    continent: "Asia",
    population: 28498687,
    flag: "flags/ye.svg",
  },
  {
    code: "zm",
    name: "Zambia",
    continent: "Africa",
    population: 17351822,
    flag: "flags/zm.svg",
  },
  {
    code: "zw",
    name: "Zimbabwe",
    continent: "Africa",
    population: 14439018,
    flag: "flags/zw.svg",
  },
];
// console.log(countries[0]);

/*---------------------------- Variables (state) ----------------------------*/
let correctAnswer = null;
let answerAttempts = 6;
let guesses = [];
let gussedCountry = null;
/*------------------------ Cached Element References ------------------------*/
const flagImageElement = document.querySelector("#flagsImage");
const guessTextElement = document.querySelector("#guessTextBox");
const guessButtonElement = document.querySelector("#guessBotton");
const messageElement = document.querySelector("#message");
const countryNameListElement = document.querySelector("#countryNameList");
const DisplayGuessesHistoryElement = document.querySelector(
  "#DisplayGuessesHistory",
);
const playAgainButtonElement = document.querySelector("#playAgainButton");
/*-------------------------------- Functions --------------------------------*/
function RandomFlag() {
  const random = Math.floor(Math.random() * countries.length);
  correctAnswer = countries[random];
  console.log(correctAnswer);
  flagImageElement.src = correctAnswer.flag;
}
function Guess(Event) {
  // if guess button pressed inter the nested between two conditions
  // if the gussed country is Correct display the whole array

  // if 0 attempts statment
  if (answerAttempts === 0) {
    playAgainButtonElement.hidden = false;
    guessTextElement.hidden = true;
    guessButtonElement.hidden = true;
    return (messageElement.textContent = "no attempts left");
  }

// save the value in text box in lower case
  const Val = guessTextElement.value.toLowerCase();
  guessTextElement.value = "";
  // console.log(Val);

// if the value is coorect and there is attempts left
  if (Val === correctAnswer.name.toLowerCase() && answerAttempts !== 0) {
    console.log("Correct");
    guesses.push(correctAnswer); 
    DisplayGuessesHistory();   
    messageElement.textContent =
      "congratulation you have guessed the correct answer ";
    playAgainButtonElement.hidden = false;
    guessTextElement.hidden = true;
    guessButtonElement.hidden = true;
  } 
  
// if the value is not correct and there is attempts left
  else if (Val !== correctAnswer.name.toLowerCase() && answerAttempts !== 0) {
    // store the rest of values related to the country
    gussedCountry = countries.find((counrty) => {
      return counrty.name.toLocaleLowerCase() === Val.toLocaleLowerCase();
    });

    // store the gussed country inside the guesses array and suptract the attempts
    if (gussedCountry) {
      guesses.push(gussedCountry);
      console.log("Wrong");
      answerAttempts--;
      DisplayGuessesHistory();
      // in case of no attempts show the lose function
      if (answerAttempts === 0) {
        messageElement.textContent =
          "You lose" + " and the correct answer is " + correctAnswer.name;
        playAgainButtonElement.hidden = false;
        guessTextElement.hidden = true;
        guessButtonElement.hidden = true;
      } 
      //display and update the attempts
      else {
        messageElement.textContent = "attempts left: " + answerAttempts;
      }
      console.log(guesses);
    } 
    else {
      console.log("no country with that name");
    }
  } 
  
  else {
    console.log("You lose" + correctAnswer.name);
    messageElement.textContent =
      "You lose" + " and the correct answer is " + correctAnswer.name;
  }
}

// the country list function for the text box
function FillCountryList() {
  countries.forEach((country) => {
    const option = document.createElement("option");
    option.value = country.name;
    countryNameListElement.appendChild(option);
  });
}
function DisplayGuessesHistory() {
  DisplayGuessesHistoryElement.innerHTML = " ";
  guesses.forEach((guess) => {
    // document.getElementById("#DisplayGuessesHistory").innerHTML = null;
    const guessRow = document.createElement("div");
    guessRow.classList.add("Guess-Row");
    // guessRow.textContent =
    //   guess.name + " " + guess.continent + " " + guess.population;
    // DisplayGuessesHistoryElement.appendChild(guessRow);

    const GuessName = document.createElement("span");
    GuessName.classList.add("Guess-Name");
    GuessName.textContent = guess.name;
    if(GuessName.textContent === correctAnswer.name){
      GuessName.classList.add("GuessName-correct");
    }else{
      GuessName.classList.add("GuessName-incorrect");
    }

    const GuessContinent = document.createElement("span");
    // GuessContinent.classList.add("Guess-Continent");
    GuessContinent.textContent = guess.continent.toLocaleLowerCase();

    // console.log(`guess continent `, GuessContinent);
    // console.log(`correct answer `, correctAnswer);
    if (
      GuessContinent.textContent === correctAnswer.continent.toLocaleLowerCase()
    ) {
      // console.log("SAME CONTINEENT");
      GuessContinent.classList.add("Guess-Continent-correct");
    } else {
      GuessContinent.classList.add("Guess-Continent-false");
    }

    const GuessPopulation = document.createElement("span");
    GuessPopulation.classList.add("Guess-Population");

    if (guess.population > correctAnswer.population) {
      GuessPopulation.textContent =  "⬇️";
      GuessPopulation.classList.add("GuessPopulation-Higher");
    } 
    else if (guess.population < correctAnswer.population) {
      GuessPopulation.textContent =  "⬆️";
      GuessPopulation.classList.add("GuessPopulation-Lower");
    } else {
      GuessPopulation.classList.add("GuessPopulation-correct");
      GuessPopulation.textContent = guess.population;
    }
    guessRow.appendChild(GuessName);
    guessRow.appendChild(GuessContinent);
    guessRow.appendChild(GuessPopulation);

    DisplayGuessesHistoryElement.appendChild(guessRow);
  });
}
function Reset() {
  answerAttempts = 6;
  guesses = [];
  gussedCountry = null;
  DisplayGuessesHistoryElement.textContent = " ";
  messageElement.textContent = "";
  guessTextElement.value = "";
  playAgainButtonElement.hidden = true;
  guessTextElement.hidden = false;
  guessButtonElement.hidden = false;
  RandomFlag();
}
FillCountryList();
RandomFlag();
/*----------------------------- Event Listeners -----------------------------*/
guessButtonElement.addEventListener("click", Guess);
// guessTextElement.addEventListener("input", Guess);

window.addEventListener("keydown", (event) => {
  // console.log(event);
  if (event.code === "Enter") {
   Guess();
  }
});
playAgainButtonElement.addEventListener("click", Reset);
