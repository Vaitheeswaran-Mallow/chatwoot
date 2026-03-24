class CreateConversationMessagePins < ActiveRecord::Migration[7.0]
  def change
    create_table :conversation_message_pins do |t|
      t.references :account, null: false, foreign_key: true
      t.references :conversation, null: false, foreign_key: true
      t.references :message, null: false, foreign_key: true
      t.references :user, null: false, foreign_key: true

      t.timestamps
    end

    add_index :conversation_message_pins, [:conversation_id, :message_id], unique: true,
                                                                           name: 'index_conversation_message_pins_on_conversation_and_message'
  end
end
