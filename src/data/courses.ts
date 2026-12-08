import python from './python.json';
import type {Course,Unit} from '../types';
export const units:Unit[]=python;
export const courses:Course[]=[
 {id:'python',title:'Python ile Programlama',units},
 {id:'algorithms',title:'Algoritmalar',units:null},
 {id:'structures',title:'Veri Yapıları',units:null},
 {id:'math',title:'Yapay Zekâ için Matematik',units:null},
 {id:'ai',title:'Yapay Zekâya Giriş',units:null}
];
