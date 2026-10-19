<script>
  import { chatService } from '$lib/services/chat.service.js';
  import { toastStore } from '$lib/stores/toast.js';
  import { Bot, MessageCircle, Send, X, User } from 'lucide-svelte';

  let open = $state(false);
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

<div class="chat-widget">
  {#if open}
    <section class="chat-panel" aria-label="Grok chat">
      <header class="chat-header">
        <div>
          <strong>Chat with Grok</strong>
          <span>Meal system assistant</span>
        </div>
        <button class="icon-button" type="button" onclick={() => (open = false)} aria-label="Close chat" title="Close chat">
          <X size={18} />
        </button>
      </header>

      <div class="chat-messages" aria-live="polite">
        {#each messages as message}
          <article class:from-user={message.role === 'user'} class="message-row">
            <div class="message-avatar">
              {#if message.role === 'user'}<User size={15} />{:else}<Bot size={15} />{/if}
            </div>
            <p class="message-bubble">{message.content}</p>
          </article>
        {/each}
        {#if sending}
          <article class="message-row"><div class="message-avatar"><Bot size={15} /></div><p class="message-bubble typing">Grok is thinking...</p></article>
        {/if}
      </div>

      <form class="chat-form" onsubmit={sendMessage}>
        <label class="sr-only" for="chat-message">Message Grok</label>
        <textarea id="chat-message" bind:value={draft} placeholder="Ask Grok about your meals..." rows="2" maxlength="4000" disabled={sending}></textarea>
        <button class="send-button" type="submit" aria-label="Send message" title="Send message" disabled={sending || !draft.trim()}><Send size={17} /></button>
      </form>
    </section>
  {/if}

  <button class="chat-toggle" type="button" onclick={() => (open = !open)} aria-label={open ? 'Close chat' : 'Ask Support'} title={open ? 'Close chat' : 'Ask Support'}>
    {#if open}<X size={22} />{:else}<MessageCircle size={21} />{/if}
    {#if !open}<span>Ask Support</span>{/if}
  </button>
</div>

<style>
  .chat-widget { position: fixed; right: 1.5rem; bottom: 1.5rem; z-index: 200; display: flex; flex-direction: column; align-items: flex-end; gap: .75rem; }
  .chat-panel { width: min(23rem, calc(100vw - 2rem)); height: min(34rem, calc(100vh - 7rem)); display: flex; flex-direction: column; overflow: hidden; background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-lg); box-shadow: var(--shadow-lg); }
  .chat-header { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .9rem 1rem; color: white; background: var(--color-sidebar); }
  .chat-header div { display: grid; gap: .15rem; }
  .chat-header span { color: rgba(255, 255, 255, .7); font-size: .75rem; }
  .icon-button { display: grid; place-items: center; width: 2rem; height: 2rem; color: white; background: transparent; border: 0; border-radius: 50%; cursor: pointer; }
  .icon-button:hover { background: rgba(255, 255, 255, .12); }
  .chat-messages { flex: 1; display: flex; flex-direction: column; gap: .75rem; padding: 1rem; overflow-y: auto; }
  .message-row { display: flex; align-items: flex-start; gap: .5rem; max-width: 90%; }
  .message-row.from-user { align-self: flex-end; flex-direction: row-reverse; }
  .message-avatar { flex: 0 0 auto; width: 1.75rem; height: 1.75rem; display: grid; place-items: center; color: var(--color-accent); background: var(--color-accent-muted); border-radius: 50%; }
  .from-user .message-avatar { color: white; background: var(--color-accent); }
  .message-bubble { margin: 0; padding: .6rem .7rem; color: var(--color-heading); background: var(--color-bg); border: 1px solid var(--color-border); border-radius: 0 .65rem .65rem .65rem; font-size: .875rem; line-height: 1.45; white-space: pre-wrap; }
  .from-user .message-bubble { color: white; background: var(--color-accent); border: 0; border-radius: .65rem 0 .65rem .65rem; }
  .typing { color: var(--color-text-muted); font-style: italic; }
  .chat-form { display: flex; align-items: flex-end; gap: .5rem; padding: .75rem; border-top: 1px solid var(--color-border); }
  textarea { flex: 1; resize: none; min-height: 2.75rem; max-height: 7rem; }
  .send-button { width: 2.5rem; height: 2.5rem; display: grid; place-items: center; flex: 0 0 auto; color: white; background: var(--color-accent); border: 0; border-radius: 50%; cursor: pointer; }
  .send-button:disabled { opacity: .45; cursor: not-allowed; }
  .chat-toggle { min-width: 3.5rem; height: 3.5rem; display: inline-flex; align-items: center; justify-content: center; gap: .5rem; padding: 0 1.1rem; color: white; background: var(--color-accent); border: 0; border-radius: 999px; box-shadow: var(--shadow-lg); cursor: pointer; font: inherit; font-size: .875rem; font-weight: 700; white-space: nowrap; }
  .chat-toggle:hover { filter: brightness(1.08); }
  .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
  @media (max-width: 640px) { .chat-widget { right: 1rem; bottom: 1rem; } .chat-panel { height: min(32rem, calc(100vh - 6rem)); } }
</style>
