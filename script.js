'use strict';

{
  const count = async () => {
    const url = 'https://pokeapi.co/api/v2/encounter-method/';

    try {
      const response = await fetch(url);
      const data = await response.json();
      console.log(data);
      return data.count;
    } catch (error) {
      console.error('取得に失敗しました:', error);
    }
  };

  const countResult = async () => {
    const countResultNumber = await count();
    const id = Math.floor(Math.random() * countResultNumber) + 1;
    console.log('id:', id);
    const url = `https://pokeapi.co/api/v2/encounter-method/${id}`;
    const response = await fetch(url);
    const data = await response.json();
    let name = '';
    if(data.names.length > 0) {
      name = data.names.find(item => item.language.name === 'en').name;
    } else {
      name = data.name;
    }
    document.getElementById('result').textContent = name;
  };

  document.getElementById('button').addEventListener('click', countResult);
}
