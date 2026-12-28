import React from 'react';
import { render, screen, within } from '@testing-library/react';
import Contact from '../pages/contact';
import { useRouter } from 'next/router';
import { getStaticProps } from '../pages/contact';

describe('Contact page', () => {
  beforeEach(() => {
    useRouter.mockImplementation(() => ({
      asPath: '/test-path',
      locale: 'en',
      query: {},
      push: jest.fn(),
      events: { on: jest.fn(), off: jest.fn() },
    }));
  });

  it('renders the contact page correctly', async () => {
    // Fetch the props for the Contact component
    const { props } = await getStaticProps({ locale: 'en' });

    // Render the Contact component with the mocked props
    const { container } = render(<Contact {...props} />);

    // Find the main element on the page
    const mainElement = container.querySelector('main');

    // Assert that the contact page is rendered correctly
    expect(
      within(mainElement).getByText('TEST CONTACT SUBTITLE')
    ).toBeInTheDocument();
    expect(within(mainElement).getByText('Test Body Text')).toBeInTheDocument();
  });
});
