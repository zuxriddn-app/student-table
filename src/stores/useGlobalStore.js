import { defineStore } from 'pinia'
import axios from 'axios'

export const useGlobalStore = defineStore('global', {
  state: () => ({
    students: JSON.parse(localStorage.getItem('global_students')) || [],
    tasks: JSON.parse(localStorage.getItem('global_tasks')) || []
  }),
  
  actions: {
    // API orqali saqlash funksiyasi
    async updateStudentScore(studentId, subject, newScore) {
      const student = this.students.find(s => s.id === studentId)
      if (student) {
        student.scores[subject] = newScore
        
        try {
          // API ga yuborish
          await axios.put(`https://6a2f8b22c9776ca6c0c5d4d9.mockapi.io/users/${studentId}`, student)
          // LocalStorage ni yangilash
          localStorage.setItem('global_students', JSON.stringify(this.students))
        } catch (error) {
          console.error("API xatosi:", error)
        }
      }
    }
  }
})