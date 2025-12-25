import Game, { 
  GameSavingData, 
  readGameSaving as loadGame, 
  writeGameSaving as saveGame 
} from './game.js';

const game = new Game();
game.start();

// Выводим данные в консоль, чтобы убедиться, что импорты работают
console.log('Дополнительные функции загружены:', loadGame, saveGame);


const rootElement = document.getElementById('root');

if (rootElement) {
  rootElement.innerHTML = `
    <div style="padding: 20px; border: 2px solid #2ecc71; border-radius: 8px; background: #f9f9f9; margin-top: 20px;">
      <h2 style="color: #27ae60;">Статус: Игра запущена!</h2>
      <p style="color: #34495e;">Все модули (Game, Domain) успешно собраны Webpack.</p>
      <p>Нажми <b>F12</b>, чтобы увидеть логи в консоли.</p>
    </div>
  `;
}