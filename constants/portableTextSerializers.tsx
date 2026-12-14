import type {
  PortableTextComponents,
  PortableTextMarkComponentProps,
  PortableTextTypeComponentProps,
} from '@portabletext/react';
import { urlFor } from '../sanity';

// Components for @portabletext/react (replaces the unmaintained
// react-portable-text serializers API).
export const SANITY_DATASET =
  process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
export const SANITY_PROJECT_ID =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'u8imjmtp';

interface InlineAudio {
  _type: 'inlineAudio';
  asset: {
    _ref: string;
  };
}

const serializers: PortableTextComponents = {
  block: {
    h1: ({ children }) => (
      <h1 className="text-3xl font-bold my-5 font-titleFont">{children}</h1>
    ),
    h2: ({ children }) => (
      <h2 className="font-titleFont font-medium text-[24px] text-primary my-3">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-titleFont font-medium text-[20px] text-primary my-3">
        {children}
      </h3>
    ),
    normal: ({ children }) => <p className="my-4">{children}</p>,
  },
  listItem: {
    bullet: ({ children }) => <li className="ml-4 list-disc">{children}</li>,
    number: ({ children }) => <li className="ml-4 list-decimal">{children}</li>,
  },
  marks: {
    link: ({
      value,
      children,
    }: PortableTextMarkComponentProps<{ _type: 'link'; href?: string }>) => (
      <a href={value?.href} className="text-cyan-500 hover:underline">
        {children}
      </a>
    ),
  },
  types: {
    image: ({ value }: PortableTextTypeComponentProps<any>) => {
      const src = urlFor(value)?.width(1200).url();
      if (!src) {
        return null;
      }
      return (
        <img
          src={src}
          alt={value.alt || ''}
          className="block w-full h-auto my-5"
          loading="lazy"
        />
      );
    },
    inlineAudio: ({
      value: {
        asset: { _ref },
      },
    }: PortableTextTypeComponentProps<InlineAudio>) => {
      const [_file, id, extension] = _ref.split('-');
      const audioUrl = `https://cdn.sanity.io/files/${SANITY_PROJECT_ID}/${SANITY_DATASET}/${id}.${extension}`;

      return (
        <audio controls className="block w-full max-w-md mx-auto mt-10">
          <source src={audioUrl} type="audio/mpeg" />
        </audio>
      );
    },
  },
};

export default serializers;
