<script lang="ts">
    import { store } from '../../services/store.svelte';
  import TodoItem from '../todo-item/todo-item.svelte';
  import './todo-list.scss'

  store.setTasks();
  const tasks = $derived(store.getTasks())
</script>

<div class='list'>
  {#each tasks as task}
    <TodoItem {...task}/>
  {/each}
</div>
