import { useState } from 'react'
import DatePicker from './components/DatePicker/DatePicker'
import { ModeButtons } from './shared/ui/buttons/ModeButton'
import { ActionButtons } from './shared/ui/buttons/ActionButton'
import { getModeLabel, getResultText } from './shared/utils/dateFormatters'
import type { DatePickerMode } from './shared/types'
import './App.css'

function App() {
  const [mode, setMode] = useState<DatePickerMode>('date')
  const [value, setValue] = useState<Date | null>(null)
  const [tempValue, setTempValue] = useState<Date | null>(null)

  const handleModeChange = (newMode: DatePickerMode) => {
    setMode(newMode)
  }

  const handleApply = () => {
    if (tempValue) {
      setValue(tempValue)
    }
  }

  const handleCancel = () => {
    setTempValue(null)
  }

  return (
    <div className="container">
      <h1>DatePicker</h1>
      
      <div className="demo-section">
        <h2>Выбрать режим</h2>
        <ModeButtons mode={mode} onChange={handleModeChange} />
      </div>

      <div className="demo-section">
        <h2>{getModeLabel(mode)}</h2>
        
        <div className="form-group">
          <label htmlFor="datepicker">Выбор:</label>
          <DatePicker
            mode={mode}
            value={tempValue || value}
            onChange={setTempValue}
            placeholder={getModeLabel(mode)}
          />
          {value && <p className="result">{getResultText(mode, value)}</p>}
        </div>
      </div>
      <ActionButtons onApply={handleApply} onCancel={handleCancel} />
    </div>
  )
}

export default App
