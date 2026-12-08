import python from './python.json';
import structures from './structures.json';
import algorithms from './algorithms.json';
import math from './math.json';
import ai from './ai.json';
import type {Course,Unit} from '../types';
export const units:Unit[]=python;
export const courses:Course[]=[
 {id:'python',title:'Python ile Programlama',units,source:'Anadolu Üniversitesi AÖF, Python ile Programlama, Doç. Dr. Özer Çelik, Mayıs 2026. E-ISBN 978-975-06-4741-3.'},
 {id:'algorithms',title:'Algoritmalar',units:algorithms,source:'Anadolu Üniversitesi AÖF, Algoritmalar, Eylül 2022. E-ISBN 978-975-06-4354-5. Sekiz ünite kapsamı kitabın içindekiler bölümünden kontrol edildi; açıklamalar ve soru senaryoları özgündür.'},
 {id:'structures',title:'Veri Yapıları',units:structures,source:'Anadolu Üniversitesi AÖF, Veri Yapıları, editör Dr. Öğr. Üyesi Mesut Aydemir, Mayıs 2022. E-ISBN 978-975-06-4362-0.'},
 {id:'math',title:'Yapay Zekâ için Matematik',units:math,source:'Anadolu Üniversitesi AÖF, Yapay Zekâ İçin Matematik, editörler Prof. Dr. Gözde Özkan Tükel ve Prof. Dr. Tunahan Turhan, 2026. Eldeki 174 sayfalık nüsha ünite 1–4 metnini içeriyor. Ünite 5–8, ön sözde açıklanan kapsam üzerinden özgün ek çalışma olarak hazırlandı; tam resmî ünite metniyle karşılaştırılmadı.'},
 {id:'ai',title:'Yapay Zekâya Giriş',units:ai,source:'Anadolu Üniversitesi AÖF, Yapay Zekâya Giriş, Dr. Melike Palsü Kurt, Mayıs 2026. E-ISBN 978-975-06-4737-6. Sekiz ünite kapsamı kitabın içindekiler bölümünden kontrol edildi; anlatım ve sorular özgündür.'}
];
