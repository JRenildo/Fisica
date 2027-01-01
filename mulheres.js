/* Projeto "Mulheres da Ciência": edições e vídeos.
   Para acrescentar um vídeo: {titulo:'...', sobre:'Cientista homenageada', src:'mulheres/2026/arquivo.mp4', poster:'mulheres/2026/arquivo.jpg'}
   ou {titulo:'...', yt:'ID_DO_YOUTUBE'}. */
window.MULHERES = {
 homenageadas:['Marie Curie','Lise Meitner','Chien-Shiung Wu','Katherine Johnson','Emmy Noether','Sônia Guimarães','Mayana Zatz','Bertha Lutz','Hedy Lamarr','Rosalind Franklin','Vera Rubin','Nise da Silveira','Marcia Barbosa','Jocelyn Bell Burnell','Ada Lovelace','Graziela Barroso'],
 edicoes:[
  {ano:2026, status:'realizada', lema:'Alunas e alunos contam a história das mulheres que mudaram a ciência.',
   escolas:[
    {sigla:'PR', nome:'E.E. Presidente Roosevelt', cor:'#ff8a3d', videos:[]},
    {sigla:'FR', nome:'E.E. Frederico Lundgren', cor:'#7c5cff', videos:[]}
   ]},
  {ano:2027, status:'aguardando', lema:'A próxima edição está sendo preparada.', escolas:[]}
 ]
};
