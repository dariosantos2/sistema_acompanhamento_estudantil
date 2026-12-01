import { Student } from "../types";

export const initialStudents: Student[] = [
  {
    id: 1, name: "Ana Clara Oliveira", grade: "5º Ano – Turma A", address: "Rua das Flores, 142",
    neighborhood: "Jardim América", city: "São Paulo – SP", status: "pending", phone: "(11) 98765-4321",
    guardian: "Maria Oliveira", initials: "AO", color: "#EBF0FF",
  },
  {
    id: 2, name: "Lucas Ferreira Santos", grade: "3º Ano – Turma B", address: "Av. Brasil, 890",
    neighborhood: "Vila Nova", city: "São Paulo – SP", status: "visited", phone: "(11) 91234-5678",
    guardian: "Paulo Santos", initials: "LS", color: "#ECFDF5",
  },
  {
    id: 3, name: "Beatriz Costa Lima", grade: "6º Ano – Turma C", address: "Rua dos Ipês, 33",
    neighborhood: "Parque das Nações", city: "São Paulo – SP", status: "pending", phone: "(11) 97890-1234",
    guardian: "Carla Lima", initials: "BL", color: "#FFF7ED",
  },
  {
    id: 4, name: "Mateus Rodrigues", grade: "4º Ano – Turma A", address: "Rua Esperança, 217",
    neighborhood: "Bom Retiro", city: "São Paulo – SP", status: "visited", phone: "(11) 96543-2109",
    guardian: "Sandra Rodrigues", initials: "MR", color: "#F5F3FF",
  },
  {
    id: 5, name: "Sofia Almeida Gomes", grade: "2º Ano – Turma B", address: "Travessa do Cedro, 78",
    neighborhood: "Santa Cruz", city: "São Paulo – SP", status: "pending", phone: "(11) 94567-8901",
    guardian: "Fernanda Gomes", initials: "SG", color: "#FFF1F2",
  },
];