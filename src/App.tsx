import { useState } from 'react';
import Modal from './Modal/Modal';

const App = () => {
  const [isModalOpened, setIsModalOpened] = useState(false);

  const open = () => setIsModalOpened(true);
  const close = () => setIsModalOpened(false);
  return (
    <div
      style={{
        width: '100%',
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <button onClick={open}>open modal</button>
      <Modal isOpen={isModalOpened} onClose={close}>
        <div>
          <h1>Title</h1>
          <p>whatever</p>
          <input type="text" placeholder="what??" />
        </div>
      </Modal>
    </div>
  );
};

export default App;
