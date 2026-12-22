import { useDispatch, useSelector } from 'react-redux';
import Button from '@/components/shared/Button/Button';
import Dropdown from '@/components/shared/Dropdown/Dropdown';
import { DropdownOption } from '@/components/shared/Dropdown/types';
import Modal from '@/components/shared/Modal/Modal';
import { setCurrentModal } from '@/state/stores/app/actions';
import { selectCurrentModal } from '@/state/stores/app/selectors';
import { Mode } from '@/theme/types';
import useTheme from '@/theme/useTheme';
import './App.scss';

const themeOptions: DropdownOption<Mode>[] = [
  { label: 'Light', value: 'light' },
  { label: 'Dark', value: 'dark' },
];

const App = () => {
  const dispatch = useDispatch();
  const currentModal = useSelector(selectCurrentModal);
  const { mode, setMode } = useTheme();

  return (
    <main className="starter">
      <Dropdown
        label="Theme"
        options={themeOptions}
        onChange={setMode}
        value={mode}
      />
      <section>
        <p>Vite + React + Base UI + Vitest</p>
        <h1>A simple template to help get you get started with Vite and React.</h1>
        <Modal
          title="Hi World!"
          trigger={<Button>Open Modal</Button>}
          open={currentModal === 'MODAL_DEFAULT'}
          onOpenChange={(open) =>
            dispatch(setCurrentModal(open ? 'MODAL_DEFAULT' : null))
          }
        />
      </section>
    </main>
  );
};

export default App;
