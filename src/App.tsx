// src/App.tsx
import { Button } from './ui/Button';

export function App() {
  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>Мой первый UI-kit</h1>

      <h3>Кнопки (Варианты)</h3>
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
        <Button variant="primary" onClick={() => alert('Нажата главная!')}>
          Главная кнопка
        </Button>
        <Button variant="secondary">
          Второстепенная
        </Button>
        <Button disabled>
          Неактивная
        </Button>
      </div>

      <h3>Кнопки (Размеры)</h3>
      <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
        <Button size="sm">Маленькая</Button>
        <Button size="md">Средняя</Button>
      </div>
    </div>
  );
}

export default App;
