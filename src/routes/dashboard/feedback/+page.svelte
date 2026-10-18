<script>
  import { chatService } from '$lib/services/chat.service.js';
  import { toastStore } from '$lib/stores/toast.js';
  import { Bot, Send, Sparkles, User } from 'lucide-svelte';

  let draft = $state('');
  let sending = $state(false);
  let messages = $state([
    { role: 'assistant', content: 'Hi! I am Grok, your meal system assistant. Ask me about your meal plan, QR code, attendance history, or how to use the dashboard.' }
  ]);

  async function sendMessage(event) {
    event.preventDefault();
    const content = draft.trim();
    if (!content || sending) return;
    messages = [...messages, { role: 'user', content }];
    draft = '';
    sending = true;
    try {
      const response = await chatService.send(messages);
      messages = [...messages, { role: 'assistant', content: response.reply }];
    } catch (error) {
      toastStore.error(error.message || 'Grok could not answer right now.');
    } finally {
      sending = false;
    }
  }
</script>

<svelte:head><title>Grok assistant — Michel Events</title></svelte:head>

<div class="chat-page fade-in">
  <header class="page-header">
    <p class="eyebrow"><Sparkles size={14} /> AI assistant</p>
    <h1>Chat with Grok</h1>
    <p>Get quick guidance while you manage your meals and attendance.</p>
  </header>

  <section class="chat-panel" aria-label="Grok chat">
    <div class="chat-messages" aria-live="polite">
      {#each messages as message}
        <article class:from-user={message.role === 'user'} class="message-row">
          <div class="message-avatar">
            {#if message.role === 'user'}<User size={17} />{:else}<Bot size={17} />{/if}
          </div>
          <p class="message-bubble">{message.content}</p>
        </article>
      {/each}
      {#if sending}
        <article class="message-row"><div class="message-avatar"><Bot size={17} /></div><p class="message-bubble typing">Grok is thinking...</p></article>
      {/if}
    </div>

    <form class="chat-form" onsubmit={sendMessage}>
      <label class="sr-only" for="chat-message">Message Grok</label>
      <textarea id="chat-message" bind:value={draft} placeholder="Ask Grok about your meals..." rows="2" maxlength="4000" disabled={sending}></textarea>
      <button class="send-button" type="submit" aria-label="Send message" disabled={sending || !draft.trim()}><Send size={18} /></button>
    </form>
  </section>
</div>

<style>
  .chat-page { max-width: 58rem; margin: 0 auto; }
  .page-header { margin-bottom: 1.5rem; }
  .eyebrow { display: flex; align-items: center; gap: .4rem; color: var(--color-accent); font-size: .75rem; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; }
  .page-header h1 { margin: .35rem 0; }
  .page-header p:last-child { color: var(--color-text-muted); }
  .chat-panel { min-height: 32rem; display: flex; flex-direction: column; overflow: hidden; background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm); }
  .chat-messages { flex: 1; display: flex; flex-direction: column; gap: 1rem; padding: 1.25rem; overflow-y: auto; }
  .message-row { display: flex; align-items: flex-start; gap: .7rem; max-width: 85%; }
  .message-row.from-user { align-self: flex-end; flex-direction: row-reverse; }
  .message-avatar { flex: 0 0 auto; width: 2rem; height: 2rem; display: grid; place-items: center; color: var(--color-accent); background: var(--color-accent-muted); border-radius: 50%; }
  .from-user .message-avatar { color: white; background: var(--color-accent); }
  .message-bubble { margin: 0; padding: .75rem .9rem; color: var(--color-heading); background: var(--color-bg); border: 1px solid var(--color-border); border-radius: 0 .75rem .75rem .75rem; line-height: 1.55; white-space: pre-wrap; }
  .from-user .message-bubble { color: white; background: var(--color-accent); border: 0; border-radius: .75rem 0 .75rem .75rem; }
  .typing { color: var(--color-text-muted); font-style: italic; }
  .chat-form { display: flex; align-items: flex-end; gap: .75rem; padding: 1rem; border-top: 1px solid var(--color-border); }
  textarea { flex: 1; resize: vertical; min-height: 3rem; max-height: 10rem; }
  .send-button { width: 2.75rem; height: 2.75rem; display: grid; place-items: center; flex: 0 0 auto; color: white; background: var(--color-accent); border: 0; border-radius: 50%; cursor: pointer; }
  .send-button:disabled { opacity: .45; cursor: not-allowed; }
  .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
  @media (max-width: 640px) { .chat-panel { min-height: calc(100vh - 13rem); } .message-row { max-width: 95%; } }
</style>
