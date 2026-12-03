import Image from 'next/image';

import type { ImageAsset, ProjectCategory } from '@/lib/projects';

export function MediaBlock({
  asset,
  placeholder,
  category,
}: {
  asset: ImageAsset | null;
  placeholder: string;
  category: ProjectCategory | 'portrait';
}) {
  return (
    <div className="media-block" data-kind={category}>
      {asset ? (
        <Image
          fill
          src={asset.src}
          alt={asset.alt}
          sizes={
            category === 'portrait'
              ? '(max-width: 720px) 90vw, 380px'
              : '(max-width: 640px) 90vw, (max-width: 940px) 44vw, 360px'
          }
        />
      ) : (
        <>
          <span className="media-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="media-caption">{placeholder}</span>
        </>
      )}
    </div>
  );
}
