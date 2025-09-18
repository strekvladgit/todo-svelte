import type { TTasks } from "@/types";
import { getTasks } from "./api";
import { nanoid } from 'nanoid'
class TasksStore {
  private tasks: TTasks[];
  private shownTasks: TTasks[];

  constructor(){
    this.tasks = $state.raw([]);
    this.shownTasks = $derived(this.tasks);
  }

  public async setTasks() {
    const tasks = await getTasks();
    this.tasks = tasks
  }

  public sortTasks(str="") {
    if(!str.length){
      this.shownTasks = this.tasks;
    }
    this.shownTasks = this.tasks.filter((task) => task.text.includes(str));
  }

  public getTasks() {
    return this.shownTasks;
  }

  public setStatus(id: string) {
    this.tasks = this.tasks.map((task)=> {
      if(task.id === id){
        return {...task, status: task.status === "done" ? "inprogress" : "done"}
      }
      return task;
    })
  }

  public addTask(text:string) {
    const newTask: TTasks = {
      id: nanoid(),
      text: text,
      status: 'inprogress'
    }
    this.tasks = [...this.tasks, newTask];
  }

  public deleteTask(id: string){
    this.tasks = this.tasks.filter((task)=> task.id!==id);
  }
}

export const store = $state(new TasksStore());

