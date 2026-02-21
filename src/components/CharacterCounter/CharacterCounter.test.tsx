import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CharacterCounter } from './CharacterCounter';

describe('CharacterCounter', () => {
  it('updates stats when typing', async () => {
    render(<CharacterCounter minWords={0} maxWords={100} />);

    const textarea = screen.getByLabelText(/content input/i);
    await userEvent.type(textarea, 'hello world');

    expect(screen.getByText('Characters')).toBeInTheDocument();
    // word count should show 2
    expect(screen.getByText('2')).toBeInTheDocument();
  });
});
