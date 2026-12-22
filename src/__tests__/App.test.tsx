import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import renderApp from './utils/renderApp';

test('renders the starter heading', () => {
  renderApp();
  expect(
    screen.getByRole('heading', {
      name: 'A simple template to help get you get started with Vite and React.',
    })
  ).toBeInTheDocument();
});

test('opens the modal', async () => {
  const user = userEvent.setup();
  renderApp();
  await user.click(screen.getByRole('button', { name: 'Open Modal' }));
  expect(screen.getByRole('dialog')).toHaveTextContent('Hi World!');
});
