class AddPinnedToConversations < ActiveRecord::Migration[7.1]
  def change
    add_column :conversations, :pinned, :boolean, default: false, null: false
    add_index :conversations, %i[account_id pinned]
  end
end
