import React from 'react';
import { IconGeneratorForm } from './components/IconGeneratorForm/IconGeneratorForm';
import { IconGrid } from './components/IconGrid/IconGrid';
import { LoadingSpinner } from './components/LoadingSpinner/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage/ErrorMessage';
import { useIconGeneration } from './hooks/useIconGeneration';
import { IconGenerationRequest } from './utils/types';
import { BackgroundLayer, AppContainer, FloatingOrb, Content } from './App.styles';

const App: React.FC = () => {
  const { generateIcons, icons, loading, error } = useIconGeneration();

  const handleSubmit = async (request: IconGenerationRequest) => {
    await generateIcons(request);
  };

  return (
    <>
      <BackgroundLayer />
      <AppContainer>
        <FloatingOrb $top="10%" $left="5%" $size="300px" $delay={0} />
        <FloatingOrb $top="60%" $left="80%" $size="400px" $delay={2} />
        <FloatingOrb $top="80%" $left="20%" $size="250px" $delay={4} />

        <Content>
          <IconGeneratorForm onSubmit={handleSubmit} loading={loading} />

          {loading && <LoadingSpinner />}

          {error && <ErrorMessage message={error} />}

          {icons && !loading && <IconGrid icons={icons.icons} prompt={icons.prompt} />}
        </Content>
      </AppContainer>
    </>
  );
};

export default App;
