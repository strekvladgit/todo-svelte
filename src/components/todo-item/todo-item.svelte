<script lang="ts">
  import type { TTasks } from '@/types';
  import './todo-item.scss'
  import { store } from '../../services/store.svelte';

  const {id, text, status}: TTasks = $props();

  const handleDelete = () => {
    store.deleteTask(id);
  }

  const toggleTask = () => {
    store.setStatus(id);
  }
</script>

<div class={`item ${status === "done" ? "done" : ""}`}>
  <div>
    <button class='checkbox' onclick={toggleTask}>
      Сделано
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8.5 2.5L4 7L2.5 5.5" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>
    <div class='text'>{text}</div>
  </div>
  <button class='bucket' onclick={handleDelete}>
    Удалить
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 19C6 20.1 6.9 21 8 21H16C17.1 21 18 20.1 18 19V9C18 7.9 17.1 7 16 7H8C6.9 7 6 7.9 6 9V19ZM18 5H15.5L14.79 4.29C14.61 4.11 14.35 4 14.09 4H9.91C9.65 4 9.39 4.11 9.21 4.29L8.5 5H6C5.45 5 5 5.45 5 6C5 6.55 5.45 7 6 7H18C18.55 7 19 6.55 19 6C19 5.45 18.55 5 18 5Z" fill="white"/>
    </svg>
  </button>
  
</div>
