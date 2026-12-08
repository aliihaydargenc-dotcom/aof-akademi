import python from './python.json';
import structures from './structures.json';
import type {Course,Unit} from '../types';
export const units:Unit[]=python;
export const courses:Course[]=[
 {id:'python',title:'Python ile Programlama',units,source:'Anadolu Üniversitesi AÖF, Python ile Programlama, Doç. Dr. Özer Çelik, Mayıs 2026. E-ISBN 978-975-06-4741-3.'},
 {id:'algorithms',title:'Algoritmalar',units:null},
 {id:'structures',title:'Veri Yapıları',units:structures,source:'Anadolu Üniversitesi AÖF, Veri Yapıları, editör Dr. Öğr. Üyesi Mesut Aydemir, Mayıs 2022. E-ISBN 978-975-06-4362-0.'},
 {id:'math',title:'Yapay Zekâ için Matematik',units:null},
 {id:'ai',title:'Yapay Zekâya Giriş',units:null}
];
