const names = [
  'Tamara & Yordi',
  'Michel, Gerrie & Ramon',
  'Mama',
  'Laura',
  '(Schoon)Papa & (Schoon)Mama',
  'Henny & John',
  'Patrick & Jantien',
  'Ali',
  'Opa & Oma',
  'Alan & Jasmijn',
  'Lauren',
  'Elise',
  'Tessa',
  'Fien',
  'Thijs',
  'Maartje',
  'Esther',
  'Martijn',
  'Maarten',
  'Lisenca'
];

names.forEach(element => {
  console.log(element + ": https://christmas.cards.ntaheij.dev/?y=" + btoa(element))
});

console.log('Noah Only: &z=LSBOb2Fo')