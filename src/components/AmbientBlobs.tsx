export default function AmbientBlobs() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <div
        className="absolute w-[500px] h-[500px] rounded-full blur-[120px] opacity-[0.08]"
        style={{
          background: '#C15B6C',
          top: '5%',
          left: '-10%',
          animation: 'blob-drift-a 26s ease-in-out infinite',
        }}
      />
      <div
        className="absolute w-[560px] h-[560px] rounded-full blur-[130px] opacity-[0.07]"
        style={{
          background: '#6F7FD9',
          top: '45%',
          right: '-12%',
          animation: 'blob-drift-b 32s ease-in-out infinite',
        }}
      />
      <div
        className="absolute w-[420px] h-[420px] rounded-full blur-[110px] opacity-[0.06]"
        style={{
          background: '#4E9E7B',
          bottom: '0%',
          left: '30%',
          animation: 'blob-drift-c 28s ease-in-out infinite',
        }}
      />
    </div>
  )
}
