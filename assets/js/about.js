import { supabase } from './supabase.js';
import { initWorkspacePage, getWorkspace, setPageMessage } from './workspace-pages.js';

await initWorkspacePage();
const workspace = getWorkspace();
if (workspace) {
  document.querySelector('#about-name').value = workspace.name || '';
  document.querySelector('#about-description').value = workspace.description || '';
  document.querySelector('#about-form').addEventListener('submit', async event => {
    event.preventDefault();
    const name = document.querySelector('#about-name').value.trim();
    const description = document.querySelector('#about-description').value.trim();
    const { error } = await supabase.from('workspaces').update({ name, description }).eq('id', workspace.id);
    if (error) return setPageMessage(error.message, 'error');
    workspace.name = name; workspace.description = description;
    setPageMessage('Profil toko berhasil diperbarui.', 'success');
  });
}
