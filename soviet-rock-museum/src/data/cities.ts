
export interface City {
  id: string
  name: string
  coordinates: [number, number]
  description: string
  activeFrom: number
}

export const cities: City[] = [
  {
    id: 'moscow',
    name: 'Москва',
    coordinates: [55.7558, 37.6173],
    description: 'Один из крупнейших центров музыкальной жизни СССР.',
    activeFrom: 0,
  },
  {
    id: 'leningrad',
    name: 'Ленинград',
    coordinates: [59.9343, 30.3351],
    description: 'Важнейший центр советской рок-культуры и андеграунда.',
    activeFrom: 1,
  },
  {
    id: 'sverdlovsk',
    name: 'Свердловск',
    coordinates: [56.8389, 60.6057],
    description: 'Центр уральской рок-сцены.',
    activeFrom: 1,
  },
  {
    id: 'novosibirsk',
    name: 'Новосибирск',
    coordinates: [55.0084, 82.9357],
    description: 'Один из городов развития сибирской музыкальной сцены.',
    activeFrom: 1,
  },
  {
    id: 'ufa',
    name: 'Уфа',
    coordinates: [54.7388, 55.9721],
    description: 'Один из центров музыкальной культуры Башкирии.',
    activeFrom: 3,
  }
]
