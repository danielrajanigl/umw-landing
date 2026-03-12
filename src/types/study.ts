export type StudyDirection =
  | 'Naturwissenschaften'
  | 'Ingenieurwissenschaften'
  | 'Umwelttechnik'
  | 'Wasser'
  | 'Luft & Klima'
  | 'Abfall & Recycling'
  | 'Energie'
  | 'Verkehr'
  | 'Recht & Planung'
  | 'Schlüsselqualifikationen'

export type ExamType =
  | 'Schriftliche Prüfung'
  | 'Mündliche Prüfung'
  | 'Studienleistung'
  | 'Portfolioprüfung'
  | 'Bachelorarbeit'

export type ModuleType =
  | 'Pflicht'
  | 'Wahlpflicht'
  | 'Ergänzung'
  | 'Schlüsselqualifikation'
  | 'Bachelorarbeit'

export type SubLectureType =
  | 'Vorlesung'
  | 'Übung'
  | 'Praktikum'
  | 'Seminar'
  | 'Exkursion'
  | 'Tutorium'

export interface SubLecture {
  name: string
  sws: number
  type: SubLectureType
}

export interface StudyModule {
  id: string
  name: string
  ects: number
  semester: number
  examType: ExamType
  hasPraktikum: boolean
  hasUebung: boolean
  subLectures: SubLecture[]
  contentBullets: [string, string, string, string, string]
  directions: StudyDirection[]
  moduleType: ModuleType
  category: string
}

export interface Semester {
  number: 1 | 2 | 3 | 4 | 5 | 6
  title: string
  description: string
  ects: number
}

export interface DirectionMeta {
  direction: StudyDirection
  color: string
  icon: string
}
