'use client';
// Client component for the floor tabs and, where we have a room map (Oak House
// and Cherry Blossom House, from Alex's pages), tap-a-room details with photos.
// The room list is real buttons (44px); the highlight boxes over the plan are
// a mouse convenience only, so keyboard and screen-reader users lose nothing.

import { useState } from 'react';
import Image from 'next/image';
import { IMAGE_SIZES } from '@/data/images';

export default function FloorPlans({ floors, photos, homeName }) {
  const [f, setF] = useState(0);
  const [r, setR] = useState(0);
  const floor = floors[f];
  const rooms = floor.rooms || [];
  const room = rooms[r];
  const byId = Object.fromEntries(photos.map((p) => [p.id, p]));
  const dim = IMAGE_SIZES[floor.img.src] || { w: floor.img.w, h: floor.img.h };
  const pick = (i) => {
    setF(i);
    setR(0);
  };

  return (
    <div className="fp">
      {floors.length > 1 && (
        <div className="fp-tabs" role="group" aria-label={`Floors at ${homeName}`}>
          {floors.map((fl, i) => (
            <button key={fl.name} type="button" aria-pressed={f === i} onClick={() => pick(i)}>
              {fl.name}
            </button>
          ))}
        </div>
      )}
      <div className={`fp-wrap${rooms.length ? '' : ' fp-wrap-single'}`}>
        <div className="fp-plan">
          <div className="fp-stage">
            {floor.img.src.endsWith('.svg') ? (
              <img src={floor.img.src} alt={`${floor.name} plan of ${homeName}`} width={dim.w} height={dim.h} />
            ) : (
              <Image src={floor.img.src} alt={`${floor.name} plan of ${homeName}`} width={dim.w} height={dim.h} sizes="(max-width: 900px) 100vw, 60vw" />
            )}
            {rooms.map((rm, i) => (
              <div
                key={rm.name}
                aria-hidden="true"
                className={`fp-hot${i === r ? ' is-on' : ''}`}
                style={{ left: `${rm.box[0]}%`, top: `${rm.box[1]}%`, width: `${rm.box[2]}%`, height: `${rm.box[3]}%` }}
                onClick={() => setR(i)}
              />
            ))}
          </div>
        </div>
        {rooms.length > 0 && (
          <div className="fp-room" aria-live="polite">
            <h3>{room.name}</h3>
            <p>{room.text}</p>
            {room.photos.filter((id) => byId[id]).length > 0 && (
              <ul className="fp-thumbs">
                {room.photos
                  .filter((id) => byId[id])
                  .map((id) => (
                    <li key={id}>
                      <Image src={byId[id].src} alt={byId[id].cap} width={240} height={160} sizes="160px" />
                    </li>
                  ))}
              </ul>
            )}
            <div className="fp-chips" role="group" aria-label={`Rooms on the ${floor.name.toLowerCase()}`}>
              {rooms.map((rm, i) => (
                <button key={rm.name} type="button" aria-pressed={i === r} onClick={() => setR(i)}>
                  {rm.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
