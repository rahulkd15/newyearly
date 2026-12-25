import type { Skin } from './types';
import './swiss-grid.css';

const two = (n: number) => String(n).padStart(2, '0');

/** International style: a visible grid, poster-sized type and one red circle that travels through the pages. */
const skin: Skin = {
  Scene: ({ index, total }) => (
    <div className="sw" data-spot={total > 1 && index === total - 1 ? 'fill' : index % 4}>
      <i className="sw-grid" />
      <i className="sw-dot" />
    </div>
  ),
  Chrome: ({ index, total, year }) => (
    <div className="sw-head">
      <span>{year}</span>
      <span>
        {two(index + 1)}/{two(total)}
      </span>
    </div>
  ),
};

export default skin;
