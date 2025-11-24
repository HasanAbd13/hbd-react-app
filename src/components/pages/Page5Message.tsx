import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Heart, ArrowLeft } from 'lucide-react';

interface Page5MessageProps {
  onBack: () => void;
}

export function Page5Message({ onBack }: Page5MessageProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-3xl mx-auto">
        {/* Back button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          className="mb-8 inline-flex items-center gap-2 text-pink-500 hover:text-pink-600 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Menu
        </motion.button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="mb-4 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            A Letter For You
          </h1>
          <p className="text-purple-600">
            {!isOpen ? 'Click the envelope to read my message' : 'From the bottom of my heart'}
          </p>
        </motion.div>

        {/* Envelope */}
        <div className="flex justify-center">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.button
                key="envelope"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8, y: -100 }}
                transition={{ duration: 0.5 }}
                onClick={() => setIsOpen(true)}
                className="relative group"
              >
                {/* Envelope container */}
                <div className="relative w-80 h-56">
                  {/* Envelope body */}
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="absolute inset-0 bg-gradient-to-br from-pink-200 to-purple-200 rounded-lg shadow-[0_8px_30px_rgb(0,0,0,0.15)]"
                  >
                    {/* Envelope flap back */}
                    <div className="absolute top-0 left-0 w-full h-28 overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-pink-300 to-purple-300 transform origin-top" 
                           style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }} />
                    </div>

                    {/* Mail icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        animate={{ 
                          scale: [1, 1.1, 1],
                        }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                      >
                        <Mail className="w-16 h-16 text-pink-500" />
                      </motion.div>
                    </div>

                    {/* Seal */}
                    <motion.div
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute top-16 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-br from-rose-400 to-pink-400 rounded-full flex items-center justify-center shadow-lg"
                    >
                      <Heart className="w-6 h-6 text-white" fill="currentColor" />
                    </motion.div>

                    {/* Text */}
                    <div className="absolute bottom-8 left-0 right-0 text-center">
                      <p className="text-purple-600 text-sm">Click to open</p>
                    </div>
                  </motion.div>
                </div>
              </motion.button>
            ) : (
              <motion.div
                key="letter"
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="w-full max-w-2xl"
              >
                {/* Letter paper */}
                <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.15)] border-2 border-pink-200 relative">
                  {/* Decorative hearts */}
                  <div className="absolute top-4 left-4">
                    <Heart className="w-4 h-4 text-pink-300" fill="currentColor" />
                  </div>
                  <div className="absolute top-4 right-4">
                    <Heart className="w-4 h-4 text-purple-300" fill="currentColor" />
                  </div>
                  <div className="absolute bottom-4 left-6">
                    <Heart className="w-3 h-3 text-pink-200" fill="currentColor" />
                  </div>
                  <div className="absolute bottom-4 right-6">
                    <Heart className="w-3 h-3 text-purple-200" fill="currentColor" />
                  </div>

                  {/* Letter content */}
                  <div className="space-y-6">
                    <div className="text-center mb-8">
                      <h3 className="text-pink-600 mb-2">My Dearest Love,</h3>
                    </div>

                    <div className="space-y-4 text-purple-700 leading-relaxed">
                      <p>
                        HAIII WAKKWKW... keknya ini bakal aku kasihin pas aku lagi sama kamu dehhh, POKOKNYA GABOLE NGELEDEK SAMSEKK AWAS KUALATTT. Aku mau serius duluuu. 
                        Hbd ya my sweetest lovel Oviana sayangg ke 21 kamu nihh dah bertambah umurnya udah tuaaa hii tapii ga ngaruh sih bakal masih aku panggil bocil kesayangan aku tercakep terlucu ternakutin seduniaa. Sebelum ituu ayo kita rewind kenangan kitaa letsgowww.
                      </p>

                      <p>
                        Di mulai dari awal kitadeket, kamu inget gaa momen kita masi chatan barengg. I don't know tp kenapa ya aku hobi bgt ngandelin kamu soal hp aku disita lahh, minta tugas ke kamu lah, bahkan curhat ke kamuuu padahal kita di rl aja gapernah ngobrol sapa sapaan aja jarang ih canggungggg. Yah ga kerasa jalanin terus ngelewatin covid, les bareng, bahkan pas kamu jatoh aku ga dikabarin tuh jujur aku sakit hati tp i don't know bukannya ga terima tp kayakkk hemm mungkin mulai ada rasa pengen diandelin kali yaa wkwk gatau yah. 
                        Jalanin terusss sampe ga kerasa ditotal 2 tahun kita chatann emm gatau bisa dibilang hts ga yaa tp ngeliat kamu gabisa asik sama aku tuh kek kit ati tapi nyalahin diri sendiri gitu lohh. Yeahhh udah ada spark gue JUJURRR. 
                        Sampailah kita jadiannn setelah aku confess WAKWKWK jujurrr itu hari terrr menegangkan dan terberani selama aku hidup di masa ituu dan aku ga bisa bayangin ngalami hal itu kek OMGGG. Singkat cerita BOOMMM kamu juga ngerasain hal yg samaaaa aku make sure jadi orang terhepiii ngubah banyak hal di hidup aku bikin suasana baru di hidup akuu.
                      </p>

                      <p>
                        Kemudiann hal yg tidak menyenangkan dimulai... n yap LDR fuckin ldr. Masa dimana harusnya aku belajar n menikmati pacaran tuh kaya gimanaa, cara treat ovi yg bener tuh gimanaa dan yah dihadepin dgn hal susah lgsg level hard bjierr. 
                        Dan yaa sampailah di part yg ga menyenangkan siee hahah itu ga usah dibahas kali ya momen itu wakwk yah aku loser gagal ajaa jadi cowo ovi. 
                        KEMUDIANNN habis gelap terbitlah terangggg, disini kita start from zero to romantic wkwk, shout out buat ovi kesayangan aku yg ngasih aku second chance buat perbaiki semua inii gada kata lain selain makasieee love. 
                        Dimulai dari balikan tp nunggu nisa tabrakan duluu lagii ahah ngakak ada aja dramanya. Sampee kita ngusahain satu sama lain yah, berkat kamuuu aku percaya kadang bukan salah orangnya tapi emg momennya aja yg belum tepat buat bersamaaa. 
                      </p>

                      <p>
                        Terusss sampailah di chapter kita spend hal baru dan hal menyenangkan barenggg. Aku jadi tau banyakkk bgt hal yg bisa dilakuin berdua kaya tenangnya suasana di curug, mam dimsum, call tiap hari, ngomong gajelas tiap hari, freak bareng, hunting photobox bareng nahhh ditunggu agenda selanjutnyaaa, cari barang lucu jugaa walau aku pgn sorakin huuu paddie kamu ilangg tp gapapa wkwk malah bisa jadi alasan aku sama kamu nyari barang baru lagi dehh wakwk yeayy hapieee.
                        Teruss lagi mari kita ngadepin semuanya bareng, berproses bareng dan hal hal menyenangkan lainnya yg bikin hidup aku lebihhhh berwarna lagi dan paling penting aku ngerasaaa hidup kalo sama kamu. 
                        Aku gabisa boong deh kamu rumah aku. bikin aku nyaman, bikin aku ngerasa nyaman, aku gatakut buat ngasi ekpresi apapun pokoknyaaa kamu semuanya bagi aku, aku bangga jadi bagian dari kanu dan sangat bersyukur kamu jadi my parter makasi yaaa dah jadi bagian dari diri akuu beruntung bgttt.
                      </p>

                      <p>
                        Aku mau bilang banyak bgtt makasih, ya walaupun ga cukup cuman bilang makasih si karena kamu selalu ada pas aku sedih, senang, semuanya. 
                        Aku jadi orang palinggg bersyukur dikasih kamu. Aku berharap kita bisa jalan bareng terus terusan, bisa ngertiin satu sama lain deh. 
                        Yaaa kamu dah bagian dari aku bgt lah, aku bangga punya kamuuu. Pokoknyaa ayo kita hadepin sama samaaa nikmatin sama sama momennya banyakin happinessnyaa berusaha buat ngejar goals kita buat hidup barenggg jadi partner selamanyaa oke bee. 
                        Kamu harus tau aku bakal jadi orang yg selalu ada buat kamu, bakal selalu di sisi kamu gimana keadaanya gimana situasinya bakal jadi garda terdepan buat kamuu. 
                      </p>

                      <p className="text-pink-600 italic">
                        Akhir dari aku I love you mostt ovianaa, I love you more than words can express, today and always 💗.
                      </p>
                    </div>

                    {/* Signature */}
                    <div className="text-right pt-6 border-t border-pink-200">
                      <p className="text-purple-600 italic">Forever yours,</p>
                      <div className="mt-2 flex justify-end items-center gap-2">
                        <span className="text-pink-600">Your Love, Hasan Abdullah</span>
                        <Heart className="w-4 h-4 text-pink-500" fill="currentColor" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
