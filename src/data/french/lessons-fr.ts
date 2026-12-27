import type { Lesson } from "@/lib/types";
import { withSentenceFoils } from "../sentence-foils";
import { sentenceFoils } from "../sentence-foils-fr";
import lesson1 from "./lessons/1";
import lesson101 from "./lessons/101";
import lesson102 from "./lessons/102";
import lesson103 from "./lessons/103";
import lesson104 from "./lessons/104";
import lesson2 from "./lessons/2";
import lesson201 from "./lessons/201";
import lesson202 from "./lessons/202";
import lesson3 from "./lessons/3";
import lesson301 from "./lessons/301";
import lesson302 from "./lessons/302";
import lesson303 from "./lessons/303";
import lesson304 from "./lessons/304";
import lesson4 from "./lessons/4";
import lesson401 from "./lessons/401";
import lesson402 from "./lessons/402";
import lesson403 from "./lessons/403";
import lesson5 from "./lessons/5";
import lesson501 from "./lessons/501";
import lesson502 from "./lessons/502";
import lesson6 from "./lessons/6";
import lesson601 from "./lessons/601";
import lesson602 from "./lessons/602";
import lesson603 from "./lessons/603";
import lesson604 from "./lessons/604";
import lesson7 from "./lessons/7";
import lesson701 from "./lessons/701";
import lesson702 from "./lessons/702";
import lesson703 from "./lessons/703";
import lesson8 from "./lessons/8";
import lesson801 from "./lessons/801";
import lesson802 from "./lessons/802";
import lesson9 from "./lessons/9";
import lesson901 from "./lessons/901";
import lesson902 from "./lessons/902";
import lesson10 from "./lessons/10";
import lesson1001 from "./lessons/1001";
import lesson1002 from "./lessons/1002";
import lesson1003 from "./lessons/1003";
import lesson1004 from "./lessons/1004";
import lesson11 from "./lessons/11";
import lesson1101 from "./lessons/1101";
import lesson1102 from "./lessons/1102";
import lesson1103 from "./lessons/1103";
import lesson1104 from "./lessons/1104";
import lesson12 from "./lessons/12";
import lesson1201 from "./lessons/1201";
import lesson1202 from "./lessons/1202";
import lesson13 from "./lessons/13";
import lesson1301 from "./lessons/1301";
import lesson1302 from "./lessons/1302";
import lesson1303 from "./lessons/1303";
import lesson14 from "./lessons/14";
import lesson1401 from "./lessons/1401";
import lesson1402 from "./lessons/1402";
import lesson1403 from "./lessons/1403";
import lesson15 from "./lessons/15";
import lesson1501 from "./lessons/1501";
import lesson1502 from "./lessons/1502";
import lesson16 from "./lessons/16";
import lesson1601 from "./lessons/1601";
import lesson1602 from "./lessons/1602";
import lesson1603 from "./lessons/1603";
import lesson17 from "./lessons/17";
import lesson1701 from "./lessons/1701";
import lesson1702 from "./lessons/1702";
import lesson1703 from "./lessons/1703";
import lesson18 from "./lessons/18";
import lesson1801 from "./lessons/1801";
import lesson1802 from "./lessons/1802";
import lesson19 from "./lessons/19";
import lesson1901 from "./lessons/1901";
import lesson1902 from "./lessons/1902";
import lesson20 from "./lessons/20";
import lesson2001 from "./lessons/2001";
import lesson2002 from "./lessons/2002";
import lesson21 from "./lessons/21";
import lesson2101 from "./lessons/2101";
import lesson2102 from "./lessons/2102";
import lesson22 from "./lessons/22";
import lesson2201 from "./lessons/2201";
import lesson2202 from "./lessons/2202";
import lesson23 from "./lessons/23";
import lesson2301 from "./lessons/2301";
import lesson2302 from "./lessons/2302";
import lesson2303 from "./lessons/2303";
import lesson2304 from "./lessons/2304";
import lesson24 from "./lessons/24";
import lesson2401 from "./lessons/2401";
import lesson2402 from "./lessons/2402";
import lesson25 from "./lessons/25";
import lesson2501 from "./lessons/2501";
import lesson2502 from "./lessons/2502";
import lesson26 from "./lessons/26";
import lesson2601 from "./lessons/2601";
import lesson2602 from "./lessons/2602";
import lesson27 from "./lessons/27";
import lesson2701 from "./lessons/2701";
import lesson2702 from "./lessons/2702";
import lesson2703 from "./lessons/2703";
import lesson28 from "./lessons/28";
import lesson2801 from "./lessons/2801";
import lesson2802 from "./lessons/2802";
import lesson2803 from "./lessons/2803";
import lesson29 from "./lessons/29";
import lesson2901 from "./lessons/2901";
import lesson2902 from "./lessons/2902";
import lesson2903 from "./lessons/2903";
import lesson30 from "./lessons/30";
import lesson3001 from "./lessons/3001";
import lesson3002 from "./lessons/3002";
import lesson3003 from "./lessons/3003";
import lesson5011 from "./lessons/5011";
import lesson5012 from "./lessons/5012";
import lesson5021 from "./lessons/5021";
import lesson5022 from "./lessons/5022";
import lesson5031 from "./lessons/5031";
import lesson5032 from "./lessons/5032";
import lesson5041 from "./lessons/5041";
import lesson5042 from "./lessons/5042";
import lesson5051 from "./lessons/5051";
import lesson5052 from "./lessons/5052";
import lesson5061 from "./lessons/5061";
import lesson5062 from "./lessons/5062";
import lesson5071 from "./lessons/5071";
import lesson5072 from "./lessons/5072";
import lesson5081 from "./lessons/5081";
import lesson5082 from "./lessons/5082";
import lesson5091 from "./lessons/5091";
import lesson5101 from "./lessons/5101";
import lesson5102 from "./lessons/5102";
import lesson5111 from "./lessons/5111";
import lesson5112 from "./lessons/5112";
import lesson5121 from "./lessons/5121";
import lesson5122 from "./lessons/5122";
import lesson5131 from "./lessons/5131";
import lesson5132 from "./lessons/5132";
import lesson5141 from "./lessons/5141";
import lesson5142 from "./lessons/5142";
import lesson5151 from "./lessons/5151";
import lesson5152 from "./lessons/5152";
import lesson5161 from "./lessons/5161";
import lesson5162 from "./lessons/5162";
import lesson5171 from "./lessons/5171";
import lesson5172 from "./lessons/5172";
import lesson5181 from "./lessons/5181";
import lesson5182 from "./lessons/5182";
import lesson404 from "./lessons/404";
import lesson803 from "./lessons/803";
import lesson1105 from "./lessons/1105";
import lesson1203 from "./lessons/1203";
import lesson1304 from "./lessons/1304";
import lesson1404 from "./lessons/1404";
import lesson1604 from "./lessons/1604";
import lesson1803 from "./lessons/1803";
import lesson1903 from "./lessons/1903";
import lesson2003 from "./lessons/2003";
import lesson2103 from "./lessons/2103";
import lesson2305 from "./lessons/2305";
import lesson5191 from "./lessons/5191";
import lesson5192 from "./lessons/5192";
import lesson5201 from "./lessons/5201";
import lesson5202 from "./lessons/5202";
import lesson5211 from "./lessons/5211";
import lesson5212 from "./lessons/5212";
import lesson5221 from "./lessons/5221";
import lesson5222 from "./lessons/5222";
import lesson5231 from "./lessons/5231";
import lesson5232 from "./lessons/5232";

// Build-time aggregate only. Browsers fetch individual /data/<lang>/lessons/<id>.json payloads.
export const FR_LESSONS: Lesson[] = withSentenceFoils([
  lesson1,
  lesson101,
  lesson102,
  lesson103,
  lesson104,
  lesson2,
  lesson201,
  lesson202,
  lesson3,
  lesson301,
  lesson302,
  lesson303,
  lesson304,
  lesson4,
  lesson401,
  lesson402,
  lesson403,
  lesson5,
  lesson501,
  lesson502,
  lesson6,
  lesson601,
  lesson602,
  lesson603,
  lesson604,
  lesson7,
  lesson701,
  lesson702,
  lesson703,
  lesson8,
  lesson801,
  lesson802,
  lesson9,
  lesson901,
  lesson902,
  lesson10,
  lesson1001,
  lesson1002,
  lesson1003,
  lesson1004,
  lesson11,
  lesson1101,
  lesson1102,
  lesson1103,
  lesson1104,
  lesson12,
  lesson1201,
  lesson1202,
  lesson13,
  lesson1301,
  lesson1302,
  lesson1303,
  lesson14,
  lesson1401,
  lesson1402,
  lesson1403,
  lesson15,
  lesson1501,
  lesson1502,
  lesson16,
  lesson1601,
  lesson1602,
  lesson1603,
  lesson17,
  lesson1701,
  lesson1702,
  lesson1703,
  lesson18,
  lesson1801,
  lesson1802,
  lesson19,
  lesson1901,
  lesson1902,
  lesson20,
  lesson2001,
  lesson2002,
  lesson21,
  lesson2101,
  lesson2102,
  lesson22,
  lesson2201,
  lesson2202,
  lesson23,
  lesson2301,
  lesson2302,
  lesson2303,
  lesson2304,
  lesson24,
  lesson2401,
  lesson2402,
  lesson25,
  lesson2501,
  lesson2502,
  lesson26,
  lesson2601,
  lesson2602,
  lesson27,
  lesson2701,
  lesson2702,
  lesson2703,
  lesson28,
  lesson2801,
  lesson2802,
  lesson2803,
  lesson29,
  lesson2901,
  lesson2902,
  lesson2903,
  lesson30,
  lesson3001,
  lesson3002,
  lesson3003,
  lesson5011,
  lesson5012,
  lesson5021,
  lesson5022,
  lesson5031,
  lesson5032,
  lesson5041,
  lesson5042,
  lesson5051,
  lesson5052,
  lesson5061,
  lesson5062,
  lesson5071,
  lesson5072,
  lesson5081,
  lesson5082,
  lesson5091,
  lesson5101,
  lesson5102,
  lesson5111,
  lesson5112,
  lesson5121,
  lesson5122,
  lesson5131,
  lesson5132,
  lesson5141,
  lesson5142,
  lesson5151,
  lesson5152,
  lesson5161,
  lesson5162,
  lesson5171,
  lesson5172,
  lesson5181,
  lesson5182,
  lesson404,
  lesson803,
  lesson1105,
  lesson1203,
  lesson1304,
  lesson1404,
  lesson1604,
  lesson1803,
  lesson1903,
  lesson2003,
  lesson2103,
  lesson2305,
  lesson5191,
  lesson5192,
  lesson5201,
  lesson5202,
  lesson5211,
  lesson5212,
  lesson5221,
  lesson5222,
  lesson5231,
  lesson5232,
], sentenceFoils);
