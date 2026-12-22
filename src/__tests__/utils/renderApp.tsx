import AppWrapper from '@/AppWrapper';
import { render } from '@testing-library/react';
import { mockedApi } from './mocks/api/ApiMock';
import mockGetConfig from './mocks/api/interceptions/mockGetConfig';
import mockMatchMedia from './mocks/mockMatchMedia';

const renderApp = () => {
  mockMatchMedia();
  mockedApi.reset();
  mockedApi.addInterceptions([mockGetConfig()]);
  mockedApi.start();
  return render(<AppWrapper />);
};

export default renderApp;
