export const specializations = [
  "Cardiology", "Dermatology", "Neurology", "Orthopedics", "Pediatrics",
  "Psychiatry", "Gynecology", "General Physician", "ENT Specialist", "Ophthalmology"
];

export interface Review {
  patientName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  experience: number;
  rating: number;
  reviewCount: number;
  image: string;
  bio: string;
  availableSlots: string[];
  consultationFee: number;
  hospital: string;
  reviews: Review[];
}

export const doctors: Doctor[] = [
  {
    id: "1",
    name: "Dr. Sarah Jenkins",
    specialization: "Cardiology",
    experience: 15,
    rating: 4.9,
    reviewCount: 124,
    image: "https://picsum.photos/seed/doctor1/300/300",
    bio: "Dr. Jenkins is a highly skilled cardiologist with over 15 years of experience in diagnosing and treating cardiovascular diseases. She is dedicated to providing comprehensive and compassionate care.",
    availableSlots: ["09:00 AM", "10:30 AM", "01:00 PM", "03:30 PM"],
    consultationFee: 150,
    hospital: "MediCare General Hospital",
    reviews: [
      { patientName: "John D.", rating: 5, comment: "Very professional and caring.", date: "2024-02-15" },
      { patientName: "Alice M.", rating: 4, comment: "Takes time to explain everything.", date: "2024-01-20" }
    ]
  },
  {
    id: "2",
    name: "Dr. Michael Chen",
    specialization: "Neurology",
    experience: 12,
    rating: 4.8,
    reviewCount: 98,
    image: "https://picsum.photos/seed/doctor2/300/300",
    bio: "Specializing in neurological disorders, Dr. Chen is known for his innovative approach to complex cases and his empathetic patient communication.",
    availableSlots: ["09:30 AM", "11:00 AM", "02:00 PM", "04:00 PM"],
    consultationFee: 180,
    hospital: "City Neuro Center",
    reviews: [
      { patientName: "Robert T.", rating: 5, comment: "Exceptional neurologist.", date: "2024-03-01" }
    ]
  },
  {
    id: "3",
    name: "Dr. Emily Rodriguez",
    specialization: "Dermatology",
    experience: 8,
    rating: 4.7,
    reviewCount: 156,
    image: "https://picsum.photos/seed/doctor3/300/300",
    bio: "Dr. Rodriguez focuses on medical and cosmetic dermatology, helping patients achieve healthy, radiant skin through personalized treatment plans.",
    availableSlots: ["10:00 AM", "11:30 AM", "02:30 PM", "04:30 PM"],
    consultationFee: 120,
    hospital: "Skin & Beauty Clinic",
    reviews: [
      { patientName: "Sarah W.", rating: 5, comment: "Cleared my acne in months!", date: "2024-02-28" }
    ]
  },
  {
    id: "4",
    name: "Dr. James Wilson",
    specialization: "Orthopedics",
    experience: 20,
    rating: 4.9,
    reviewCount: 210,
    image: "https://picsum.photos/seed/doctor4/300/300",
    bio: "A veteran orthopedic surgeon, Dr. Wilson has successfully performed hundreds of joint replacement surgeries and sports injury treatments.",
    availableSlots: ["08:30 AM", "10:00 AM", "01:30 PM"],
    consultationFee: 200,
    hospital: "Orthopedic Institute",
    reviews: [
      { patientName: "Mark L.", rating: 5, comment: "Got me back on my feet after a sports injury.", date: "2024-01-10" }
    ]
  },
  {
    id: "5",
    name: "Dr. Anita Patel",
    specialization: "Pediatrics",
    experience: 10,
    rating: 4.9,
    reviewCount: 185,
    image: "https://picsum.photos/seed/doctor5/300/300",
    bio: "Dr. Patel is a gentle and patient pediatrician who loves working with children and ensuring their healthy development from infancy through adolescence.",
    availableSlots: ["09:00 AM", "10:30 AM", "03:00 PM", "04:30 PM"],
    consultationFee: 110,
    hospital: "Children's Care Hospital",
    reviews: [
      { patientName: "Laura K.", rating: 5, comment: "My kids love visiting Dr. Patel.", date: "2024-03-05" }
    ]
  },
  {
    id: "6",
    name: "Dr. David Thompson",
    specialization: "Psychiatry",
    experience: 14,
    rating: 4.6,
    reviewCount: 82,
    image: "https://picsum.photos/seed/doctor6/300/300",
    bio: "Dr. Thompson provides compassionate mental health care, specializing in anxiety, depression, and stress management therapies.",
    availableSlots: ["11:00 AM", "01:00 PM", "03:00 PM", "05:00 PM"],
    consultationFee: 160,
    hospital: "Mind & Wellness Clinic",
    reviews: [
      { patientName: "Anonymous", rating: 4, comment: "Very understanding and helpful.", date: "2024-02-20" }
    ]
  },
  {
    id: "7",
    name: "Dr. Lisa Wong",
    specialization: "Gynecology",
    experience: 16,
    rating: 4.8,
    reviewCount: 140,
    image: "https://picsum.photos/seed/doctor7/300/300",
    bio: "Committed to women's health, Dr. Wong offers expert care in obstetrics and gynecology, guiding patients through all stages of life.",
    availableSlots: ["09:30 AM", "11:30 AM", "02:00 PM"],
    consultationFee: 140,
    hospital: "Women's Health Center",
    reviews: [
      { patientName: "Jessica B.", rating: 5, comment: "Made me feel very comfortable.", date: "2024-01-15" }
    ]
  },
  {
    id: "8",
    name: "Dr. Richard Davis",
    specialization: "General Physician",
    experience: 25,
    rating: 4.5,
    reviewCount: 300,
    image: "https://picsum.photos/seed/doctor8/300/300",
    bio: "A trusted family doctor, Dr. Davis focuses on preventive medicine and comprehensive health checkups for patients of all ages.",
    availableSlots: ["08:00 AM", "10:00 AM", "12:00 PM", "02:00 PM", "04:00 PM"],
    consultationFee: 90,
    hospital: "Community Health Clinic",
    reviews: [
      { patientName: "Tom H.", rating: 4, comment: "Reliable and experienced.", date: "2024-03-02" }
    ]
  },
  {
    id: "9",
    name: "Dr. Maria Garcia",
    specialization: "ENT Specialist",
    experience: 11,
    rating: 4.7,
    reviewCount: 115,
    image: "https://picsum.photos/seed/doctor9/300/300",
    bio: "Dr. Garcia specializes in diagnosing and treating conditions of the ear, nose, and throat, providing both medical and surgical solutions.",
    availableSlots: ["10:30 AM", "01:30 PM", "03:30 PM"],
    consultationFee: 130,
    hospital: "ENT Associates",
    reviews: [
      { patientName: "Chris E.", rating: 5, comment: "Resolved my chronic sinus issues.", date: "2024-02-10" }
    ]
  },
  {
    id: "10",
    name: "Dr. William Taylor",
    specialization: "Ophthalmology",
    experience: 18,
    rating: 4.9,
    reviewCount: 175,
    image: "https://picsum.photos/seed/doctor10/300/300",
    bio: "A leading eye specialist, Dr. Taylor offers advanced treatments for vision problems, including laser eye surgery and comprehensive eye exams.",
    availableSlots: ["09:00 AM", "11:00 AM", "02:30 PM", "04:00 PM"],
    consultationFee: 150,
    hospital: "Vision Care Eye Hospital",
    reviews: [
      { patientName: "Nancy F.", rating: 5, comment: "Excellent service and clear vision now!", date: "2024-01-25" }
    ]
  },
  {
    id: "11",
    name: "Dr. Jessica Lee",
    specialization: "Cardiology",
    experience: 9,
    rating: 4.6,
    reviewCount: 88,
    image: "https://picsum.photos/seed/doctor11/300/300",
    bio: "Dr. Lee brings a modern approach to cardiology, utilizing the latest technology to monitor and improve her patients' heart health.",
    availableSlots: ["10:00 AM", "12:00 PM", "03:00 PM"],
    consultationFee: 140,
    hospital: "MediCare General Hospital",
    reviews: [
      { patientName: "Paul G.", rating: 4, comment: "Thorough and attentive.", date: "2024-02-05" }
    ]
  },
  {
    id: "12",
    name: "Dr. Thomas Anderson",
    specialization: "Dermatology",
    experience: 13,
    rating: 4.8,
    reviewCount: 132,
    image: "https://picsum.photos/seed/doctor12/300/300",
    bio: "Known for his expertise in skin cancer screening and treatment, Dr. Anderson is a highly respected figure in the dermatology community.",
    availableSlots: ["09:30 AM", "01:00 PM", "04:30 PM"],
    consultationFee: 135,
    hospital: "Skin & Beauty Clinic",
    reviews: [
      { patientName: "Megan R.", rating: 5, comment: "Saved my life with an early melanoma catch.", date: "2024-03-08" }
    ]
  }
];
