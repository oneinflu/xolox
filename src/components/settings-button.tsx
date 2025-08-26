import { Settings } from 'lucide-react'
import { useNavigate } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'

export function SettingsButton() {
  const navigate = useNavigate()

  return (
    <Button
      variant='ghost'
      size='icon'
      className='scale-95 rounded-full'
      onClick={() => navigate({ to: '/settings' })}
    >
      <Settings className='size-[1.2rem]' />
      <span className='sr-only'>Open settings</span>
    </Button>
  )
}