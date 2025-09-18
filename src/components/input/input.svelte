<script lang="ts">
  import './input.scss'

  type TInput = { placeholder: string, name: string, oninput: (e: Event)=> void }

  let { oninput, placeholder, name }: TInput = $props();

</script>

<input type="text" placeholder={placeholder} name={name} class='input' oninput={oninput}/>
