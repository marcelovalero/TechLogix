import { storageService } from './storageService';
import type { Task } from '@/lib/types';
// Comentado até a migração
// import { collection, doc, setDoc, writeBatch } from "firebase/firestore"; 
// import { db } from '@/firebase/config'; // Assumindo que db será exportado de config

export const dataAdapter = {
  /**
   * Busca tarefas filtrando por ID do projeto.
   */
  fetchTasks: async (projectId: string): Promise<Task[]> => {
    const isFirebaseActive = false;

    if (isFirebaseActive) {
      // Futura implementação: query(collection(db, "tasks"), where("project", "==", projectId))
      return []; 
    } else {
      // Busca atual com filtro de segurança
      const allTasks = storageService.get<Task[]>('tasks') || [];
      return allTasks.filter(t => String(t.project) === String(projectId));
    }
  },

  /**
   * Salva uma única tarefa, criando se não existir ou atualizando se existir.
   */
  saveTask: async (task: Task) => {
    const isFirebaseActive = false; // Mude para true quando tiver o Plano Blaze

    if (isFirebaseActive) {
      // Lógica real do Firebase que ficará pronta
      // const docRef = doc(db, "tasks", task.id);
      // await setDoc(docRef, task, { merge: true });
      console.log(`Firebase: Tarefa ${task.id} salva na nuvem.`);
    } else {
      // Mantém o funcionamento atual
      const tasks = storageService.get<Task[]>('tasks') || [];
      const taskIndex = tasks.findIndex(t => t.id === task.id);
      
      if (taskIndex > -1) {
        // Update existing task
        tasks[taskIndex] = task;
      } else {
        // Add new task to the beginning
        tasks.unshift(task);
      }
      storageService.save('tasks', tasks);
      console.log(`LocalStorage: Tarefa ${task.id} salva localmente (Modo Offline).`);
    }
  },

  /**
   * Salva um array de novas tarefas.
   */
  saveTasks: async (newTasks: Task[]) => {
    const isFirebaseActive = false;

    if (isFirebaseActive) {
      // Em uma aplicação real, isso usaria um batch write para eficiência
      // const batch = writeBatch(db);
      // newTasks.forEach(task => {
      //   const docRef = doc(collection(db, "tasks")); // Auto-generate ID
      //   batch.set(docRef, task);
      // });
      // await batch.commit();
      console.log(`Firebase: ${newTasks.length} tarefas enviadas para a nuvem.`);
    } else {
      // Mantém o funcionamento atual
      const tasks = storageService.get<Task[]>('tasks') || [];
      storageService.save('tasks', [...newTasks, ...tasks]);
      console.log(`LocalStorage: ${newTasks.length} tarefas salvas localmente (Modo Offline).`);
    }
  }
};
