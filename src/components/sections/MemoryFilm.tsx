import { motion } from 'framer-motion'

const memories = [
  { type: 'image', src: '/photos/memory-1.jpg', text: 'Every story has a beginning.' },
  { type: 'image', src: '/photos/memory-2.jpg', text: 'One smile was enough.' },
  { type: 'video', src: '/video/video-1.mp4', text: 'Still one of my favorite moments.' },
  { type: 'image', src: '/photos/memory-3.jpg', text: 'I wish I could relive this day.' },
  { type: 'image', src: '/photos/memory-4.jpg', text: 'Some moments stay forever.' },
  { type: 'video', src: '/video/video-2.mp4', text: 'This one makes me smile every time.' },
  { type: 'image', src: '/photos/memory-5.jpg', text: 'Small moments. Big feelings.' },
  { type: 'image', src: '/photos/memory-6.jpg', text: 'I am glad it was you.' },
  { type: 'image', src: '/photos/memory-7.jpg', text: 'And this is only the beginning.' },
]

export function MemoryFilm() {
  return (
    <section className="bg-black px-5 py-36">
      <div className="mx-auto flex max-w-5xl flex-col gap-40">
        {memories.map((memory, index) => (
          <motion.div
            key={memory.src}
            initial={{ opacity: 0, y: 120, scale: 0.92, filter: 'blur(18px)' }}
            whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: false, amount: 0.45 }}
            transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-h-screen flex-col items-center justify-center"
          >
            <p className="mb-8 text-xs font-medium tracking-[0.35em] text-white/35 uppercase">
              Memory {String(index + 1).padStart(2, '0')}
            </p>

            <motion.div
              whileInView={{ scale: [0.98, 1.03] }}
              viewport={{ once: false, amount: 0.7 }}
              transition={{ duration: 5, ease: 'easeInOut' }}
              className="
                relative
                mx-auto
                aspect-[9/16]
                w-full
                max-w-[420px]
                overflow-hidden
                rounded-[36px]
                border
                border-white/10
                bg-white/[0.03]
                shadow-[0_40px_140px_rgba(0,0,0,0.75)]
              "
            >
              {memory.type === 'image' ? (
                <img
                  src={memory.src}
                  alt={memory.text}
                  className="h-full w-full object-cover"
                />
              ) : (
                <video
                  src={memory.src}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                />
              )}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/15" />
              <div className="pointer-events-none absolute inset-0 rounded-[36px] ring-1 ring-white/10" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: false, amount: 0.8 }}
              transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="
                mt-10
                max-w-xl
                px-6
                text-center
                text-lg
                font-light
                leading-8
                text-white/80
                sm:text-2xl
              "
            >
              {memory.text}
            </motion.p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}