import { useEffect, useRef } from 'react'

const BirthdayAudio = ({ isPlaying }) => {
  const audioRef = useRef(null)

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      const playAudio = async () => {
        try {
          await audioRef.current.play()
        } catch (error) {
          console.log('Audio play failed (this is normal on some browsers):', error)
          // Audio will play when user interacts with the page
        }
      }
      playAudio()
    }
  }, [isPlaying])

  return (
    <audio
      ref={audioRef}
      loop
      preload="auto"
      controls={false}
    >
      <source src="/birthday-song.mp3" type="audio/mpeg" />
      <source src="/birthday-song.ogg" type="audio/ogg" />
      Your browser does not support the audio element.
    </audio>
  )
}

export default BirthdayAudio
