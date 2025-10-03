export const services = [
  { id: 1, name: 'Manicure Classic', price: 20, duration: '45 min' },
  { id: 2, name: 'Nail Art Design', price: 35, duration: '60 min' },
  { id: 3, name: 'Gel Polish', price: 25, duration: '45 min' },
  { id: 4, name: 'Pedicure Spa', price: 30, duration: '60 min' },
  { id: 5, name: 'Nail Extension', price: 50, duration: '90 min' },
  { id: 6, name: 'Nail Care Treatment', price: 40, duration: '75 min' }
]

export const technicians = [
  {
    id: 1,
    name: 'Sarah Kim',
    specialty: 'Nail Art & Design'
  },
  {
    id: 2,
    name: 'Jessica Chen',
    specialty: 'Gel & Extensions'
  },
  {
    id: 3,
    name: 'Maria Lopez',
    specialty: 'Classic Manicure'
  },
  {
    id: 4,
    name: 'Emily Johnson',
    specialty: 'Spa Pedicure'
  },
  {
    id: 5,
    name: 'Lisa Wang',
    specialty: 'Nail Care Treatment'
  }
]

export const timeSlots = [
  '9:00 AM',
  '9:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '1:00 PM',
  '1:30 PM',
  '2:00 PM',
  '2:30 PM',
  '3:00 PM',
  '3:30 PM',
  '4:00 PM',
  '4:30 PM',
  '5:00 PM',
  '5:30 PM',
  '6:00 PM',
  '6:30 PM',
  '7:00 PM'
]

export type Service = {
  id: number
  name: string
  price: number
  duration: string
}

export type Technician = {
  id: number
  name: string
  specialty: string
}

export type FormData = {
  name: string
  email: string
  phone: string
  notes: string
}
