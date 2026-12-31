import chalkboard from '../photos/chalkboard-1600.webp'
import chalkboardS from '../photos/chalkboard-800.webp'
import bench from '../photos/welder-bench-1600.webp'
import benchS from '../photos/welder-bench-800.webp'
import classroom from '../photos/classroom-1600.webp'
import classroomS from '../photos/classroom-800.webp'
import welder from '../photos/welder-1600.webp'
import welderS from '../photos/welder-800.webp'
import fields from '../photos/fields-bihar-1600.webp'
import fieldsS from '../photos/fields-bihar-800.webp'
import sparks from '../photos/sparks-1600.webp'
import sparksS from '../photos/sparks-800.webp'

// Real, free-to-use stock photos standing in until BEWT's own photos arrive.
// When you replace one, set `stock: false` and the "Representative photo" note goes.
export const photos = {
  chalkboard: { src: chalkboard, small: chalkboardS, stock: true, alt: 'A student in uniform writing on a blackboard', credit: 'Nikhita S on Unsplash', url: 'https://unsplash.com/photos/NsPDiPFTp4c' },
  bench: { src: bench, small: benchS, stock: true, alt: 'A welder in a face shield working on a steel section', credit: 'Pexels, photo 15209789', url: 'https://www.pexels.com/photo/15209789/' },
  classroom: { src: classroom, small: classroomS, stock: true, alt: 'Students listening in a full classroom', credit: 'Pexels, photo 3231359', url: 'https://www.pexels.com/photo/3231359/' },
  welder: { src: welder, small: welderS, stock: true, alt: 'Close view of a welder joining steel bars', credit: 'Pexels, photo 2381463', url: 'https://www.pexels.com/photo/2381463/' },
  fields: { src: fields, small: fieldsS, stock: true, alt: 'People working in green rice fields in rural Bihar', credit: 'Manish Patel on Unsplash', url: 'https://unsplash.com/photos/tWVhvQEwZvg' },
  sparks: { src: sparks, small: sparksS, stock: true, alt: 'A worker cutting metal with sparks flying', credit: 'Pexels, photo 15888227', url: 'https://www.pexels.com/photo/15888227/' },
}
