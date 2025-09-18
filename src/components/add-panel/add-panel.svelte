<script lang="ts">
  import { store } from '../../services/store.svelte';
  import Button from '../button/button.svelte';
  import Input from '../input/input.svelte';
  import './add-panel.scss'

  let inputValue = $state<string>('');

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    store.addTask(inputValue);
  }

  const handleInput = (e: Event) => {
    const target = e.target as HTMLInputElement;
    inputValue = target.value;
  }
</script>

<form class='add_form' onsubmit={handleSubmit}>
  <Input name='add' placeholder='Добавить задачу' oninput={handleInput}/>
  <Button>
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M19 13H13V19H11V13H5V11H11V5H13V11H19V13Z" fill="white"/>
    </svg>
  </Button>
</form>


