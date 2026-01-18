import Papa from 'papaparse';
import { Character } from '../types';

// For Expo, we'll use a simpler approach - embed the CSV data
// In production, you might want to use expo-asset or a different method
const CSV_DATA = `name,category1,category2,category3
Child,human,age,family
Mother,human,family,
Old lady,human,age,family
Scientist,human,profession,
Alien,fantasy,scifi,
Frog,animal,,
Fairy,fantasy,,
Priest,human,profession,
Father,human,family,
Grandfather,human,age,family
Teenager,human,age,family
Baby,human,age,family
Elderly man,human,age,family
Doctor,human,profession,
Teacher,human,profession,
Chef,human,profession,
Police officer,human,profession,
Firefighter,human,profession,
Nurse,human,profession,
Lawyer,human,profession,
Judge,human,profession,
Pilot,human,profession,
Astronaut,human,profession,scifi
Engineer,human,profession,
Artist,human,profession,
Musician,human,profession,
Writer,human,profession,
Journalist,human,profession,
Photographer,human,profession,
Farmer,human,profession,
Soldier,human,profession,
Sailor,human,profession,
Mechanic,human,profession,
Electrician,human,profession,
Plumber,human,profession,
Carpenter,human,profession,
Architect,human,profession,
Dentist,human,profession,
Veterinarian,human,profession,
Librarian,human,profession,
Waiter,human,profession,
Bartender,human,profession,
Magician,human,profession,fantasy
Clown,human,profession,
Mime,human,profession,
Fortune teller,human,profession,fantasy
Barber,human,profession,
Tailor,human,profession,
Baker,human,profession,
Butcher,human,profession,
Fisherman,human,profession,
Hunter,human,profession,
Explorer,human,profession,
Archaeologist,human,profession,
Historian,human,profession,
Philosopher,human,profession,
Mathematician,human,profession,
Psychologist,human,profession,
Detective,human,profession,
Spy,human,profession,
Thief,human,profession,
Pirate,human,historical,
Ninja,human,historical,
Samurai,human,historical,
Knight,human,historical,
King,human,historical,
Queen,human,historical,
Prince,human,historical,
Princess,human,historical,
Wizard,human,fantasy,
Witch,human,fantasy,
Vampire,human,fantasy,
Zombie,human,fantasy,
Mummy,human,historical,
Ghost,human,fantasy,
Superhero,human,fantasy,
Villain,human,fantasy,
Dog,animal,,
Cat,animal,,
Bird,animal,,
Lion,animal,,
Tiger,animal,,
Bear,animal,,
Elephant,animal,,
Monkey,animal,,
Rabbit,animal,,
Mouse,animal,,
Snake,animal,,
Spider,animal,,
Shark,animal,,
Whale,animal,,
Dolphin,animal,,
Penguin,animal,,
Owl,animal,,
Eagle,animal,,
Horse,animal,,
Cow,animal,,
Pig,animal,,
Chicken,animal,,
Duck,animal,,
Bee,animal,,
Butterfly,animal,,
Dragon,fantasy,,
Mermaid,fantasy,,
Elf,fantasy,,
Dwarf,fantasy,,
Giant,human,fantasy,
Robot,scifi,,
Cyborg,human,scifi,
Android,scifi,,
Caveman,human,historical,
Viking,human,historical,
Gladiator,human,historical,
Pharaoh,human,historical,
Jester,human,historical,
Acrobat,human,profession,`;

export const loadCharactersFromCSV = async (): Promise<Character[]> => {
  try {
    return new Promise((resolve, reject) => {
      Papa.parse(CSV_DATA, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          const characters: Character[] = results.data.map((row: any) => {
            const categories: string[] = [];
            if (row.category1) categories.push(row.category1);
            if (row.category2) categories.push(row.category2);
            if (row.category3) categories.push(row.category3);
            
            return {
              name: row.name || '',
              categories: categories.filter(c => c && c.trim() !== ''),
            };
          }).filter((char: Character) => char.name !== '');
          
          resolve(characters);
        },
        error: (error) => {
          reject(error);
        },
      });
    });
  } catch (error) {
    console.error('Error loading characters CSV:', error);
    return [];
  }
};

export const filterCharactersByCategory = (
  characters: Character[],
  selectedCategories: string[]
): Character[] => {
  if (selectedCategories.length === 0 || selectedCategories.includes('All')) {
    return characters;
  }
  
  return characters.filter((character) =>
    character.categories.some((cat) => selectedCategories.includes(cat))
  );
};

export const getAllCategories = (characters: Character[]): string[] => {
  const categorySet = new Set<string>();
  characters.forEach((character) => {
    character.categories.forEach((cat) => categorySet.add(cat));
  });
  return Array.from(categorySet).sort();
};
