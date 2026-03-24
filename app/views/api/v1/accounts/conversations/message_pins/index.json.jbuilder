json.payload do
  json.array! @message_pins do |message_pin|
    json.message do
      json.partial! 'api/v1/models/message', message: message_pin.message
    end
    json.pinned_at message_pin.created_at.to_i
    json.pinned_by do
      json.partial! 'api/v1/models/agent', formats: [:json], resource: message_pin.user
    end
  end
end
