<script lang="ts">
  import AddPanel from "../add-panel/add-panel.svelte";
  import Header from "../header/header.svelte";
  import SearchPanel from "../search-panel/search-panel.svelte";
  import TodoList from "../todo-list/todo-list.svelte";

  import './app.scss'
</script>

<main class='container'>
  <div>
    <Header />
    <SearchPanel />
    <TodoList />
  </div>
  <AddPanel />
</main>

<style>
  
</style>
