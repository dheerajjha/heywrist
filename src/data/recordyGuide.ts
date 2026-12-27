export const recordyGuides = [
  {
    lang: "en",
    language: "English",
    title: "How to transcribe an M4A or MP3 on iPhone",
    description: "Import an audio file from Files into Recordy, check the transcript against the recording and save the text as a PDF or TXT file.",
    limit: "Recordy can transcribe recordings up to 10 minutes long for free. Longer recordings require Recordy Pro.",
    steps: [
      ["Save a copy in Files", "In Voice Memos, select the recording, tap …, then Share and Save to Files. If the audio is already in Files, skip this step."],
      ["Import the audio", "On Recordy’s home screen, tap the down arrow in the top left (Import audio). Choose your file. The recording opens in Recordy."],
      ["Check the words", "If transcription hasn’t started, tap Transcribe. Play back names, dates and amounts to check them. If the words look wrong, choose the language spoken in the recording and tap Transcribe Again."],
      ["Save the transcript", "Once the text is ready, tap … → Share → Transcript (PDF) for a document, or choose TXT for editable text. Tap Save to Files and pick a folder."],
    ],
    privacy: "Recordy uses Apple Speech. Depending on your settings, device and language, Apple may process speech on its servers. Check that you have permission to transcribe the recording.",
    download: "Get Recordy on the App Store",
  },
  {
    lang: "es",
    language: "Español",
    title: "Cómo transcribir un archivo M4A o MP3 en el iPhone",
    description: "Importa un audio de Archivos en Recordy, comprueba la transcripción con la grabación original y guarda el texto en PDF o TXT.",
    limit: "Con Recordy puedes transcribir gratis grabaciones de hasta 10 minutos. Para las más largas necesitas Recordy Pro.",
    steps: [
      ["Guarda una copia en Archivos", "En Notas de Voz, elige la grabación y toca …, Compartir y Guardar en Archivos. Si el audio ya está en Archivos, pasa al siguiente paso."],
      ["Importa el audio", "En la pantalla de inicio de Recordy, toca la flecha hacia abajo de la esquina superior izquierda (Importar audio). Elige el archivo. La grabación se abrirá en Recordy."],
      ["Revisa el texto", "Si la transcripción no empieza sola, toca Transcribir. Escucha los nombres, las fechas y las cantidades para comprobarlos. Si el texto no tiene sentido, elige el idioma que se habla en el audio y toca Transcribir de nuevo."],
      ["Guarda la transcripción", "Cuando aparezca el texto, toca … → Compartir → Transcripción (PDF) para obtener un documento, o elige TXT para editar el texto. Toca Guardar en Archivos y elige una carpeta."],
    ],
    privacy: "Recordy usa el reconocimiento de voz de Apple. Según los ajustes, el dispositivo y el idioma, Apple puede procesar el audio en sus servidores. Comprueba que tienes permiso para transcribir la grabación.",
    download: "Descargar Recordy en el App Store",
  },
  {
    lang: "pt-BR",
    language: "Português (Brasil)",
    title: "Como transcrever um áudio M4A ou MP3 no iPhone",
    description: "Importe um áudio do app Arquivos para o Recordy, confira a transcrição ouvindo a gravação e salve o texto em PDF ou TXT.",
    limit: "O Recordy transcreve gratuitamente gravações de até 10 minutos. Para gravações mais longas, você precisa do Recordy Pro.",
    steps: [
      ["Salve uma cópia no app Arquivos", "No Gravador, selecione a gravação, toque em …, depois em Compartilhar e em Salvar em Arquivos. Se o áudio já estiver no app Arquivos, pule esta etapa."],
      ["Importe o áudio", "Na tela inicial do Recordy, toque na seta para baixo no canto superior esquerdo (Importar áudio). Selecione o arquivo para abrir a gravação no Recordy."],
      ["Confira o texto", "Se a transcrição não começar sozinha, toque em Transcrever. Ouça a gravação para conferir nomes, datas e valores. Se o texto não fizer sentido, escolha o idioma falado na gravação e toque em Transcrever novamente."],
      ["Salve a transcrição", "Quando o texto estiver pronto, toque em … → Compartilhar → Transcrição (PDF) para criar um documento ou escolha TXT para editar o texto. Toque em Salvar em Arquivos e escolha uma pasta."],
    ],
    privacy: "O Recordy usa o reconhecimento de fala da Apple. Dependendo dos ajustes, do aparelho e do idioma, a Apple pode processar o áudio em seus servidores. Confirme se você tem permissão para transcrever a gravação.",
    download: "Baixar o Recordy na App Store",
  },
  {
    lang: "fr",
    language: "Français",
    title: "Comment transcrire un fichier M4A ou MP3 sur iPhone",
    description: "Importez un enregistrement depuis Fichiers dans Recordy, vérifiez la transcription à l’écoute et enregistrez le texte en PDF ou TXT.",
    limit: "Recordy transcrit gratuitement les enregistrements de 10 minutes ou moins. Au-delà de 10 minutes, il faut Recordy Pro.",
    steps: [
      ["Enregistrez une copie dans Fichiers", "Dans Dictaphone, sélectionnez l’enregistrement, touchez …, puis Partager et Enregistrer dans Fichiers. Si le fichier s’y trouve déjà, passez à l’étape suivante."],
      ["Importez le fichier audio", "Sur l’écran d’accueil de Recordy, touchez la flèche vers le bas en haut à gauche (Importer un audio). Choisissez le fichier. L’enregistrement s’ouvre dans Recordy."],
      ["Vérifiez le texte", "Si la transcription ne démarre pas, touchez Transcrire. Réécoutez les noms, les dates et les montants pour les vérifier. Si le texte est incohérent, choisissez la langue parlée dans l’enregistrement et touchez Transcrire à nouveau."],
      ["Enregistrez la transcription", "Une fois le texte prêt, touchez … → Partager → Transcription (PDF) pour créer un document ou choisissez TXT pour modifier le texte. Touchez Enregistrer dans Fichiers et sélectionnez un dossier."],
    ],
    privacy: "Recordy utilise la reconnaissance vocale d’Apple. Selon vos réglages, votre appareil et la langue, Apple peut traiter l’audio sur ses serveurs. Vérifiez que vous avez l’autorisation de transcrire l’enregistrement.",
    download: "Télécharger Recordy sur l’App Store",
  },
];

export function guidePath(lang: string) {
  return `/recordy/transcribe-audio/${lang.toLowerCase()}`;
}
