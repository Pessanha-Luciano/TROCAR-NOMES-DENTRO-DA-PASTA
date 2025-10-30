function alterarNomesDocumentos() {
  var id_da_pasta = "15xN5_C74gjh00OHDbXztpE5nfIvYubZV"; // ID da pasta do Drive
  var nomes = 
  [
    
  "OUVINDO OS ALUNOS - 1001 - 1º BI 2024", 
  "OUVINDO OS ALUNOS - 1002 - 1º BI 2024", 
  "OUVINDO OS ALUNOS - 1003 - 1º BI 2024", 
  "OUVINDO OS ALUNOS - 1004 - 1º BI 2024", 
  "OUVINDO OS ALUNOS - 1005 - 1º BI 2024", 
  "OUVINDO OS ALUNOS - 2001 - 1º BI 2024", 
  "OUVINDO OS ALUNOS - 2002 - 1º BI 2024", 
  "OUVINDO OS ALUNOS - 2003 - 1º BI 2024", 
  "OUVINDO OS ALUNOS - 2004 - 1º BI 2024", 
  "OUVINDO OS ALUNOS - 3001 - 1º BI 2024", 
  "OUVINDO OS ALUNOS - 3002 - 1º BI 2024", 
  "OUVINDO OS ALUNOS - 3003 - 1º BI 2024", 
  "OUVINDO OS ALUNOS - 3004 - 1º BI 2024", 
  "OUVINDO OS ALUNOS - NEJA 1 - 1º SEM - 1º BI 2024", 
  "OUVINDO OS ALUNOS - NEJA 2 - 1º SEM - 1º BI 2024", 
  "OUVINDO OS ALUNOS - NEJA 3 - 1º SEM - 1º BI 2024", 
  "OUVINDO OS ALUNOS - NEJA 4 - 1º SEM - 1º BI 2024"

  ]; // Array com os novos nomes dos documentos

  var folder = DriveApp.getFolderById(id_da_pasta); // Obter a pasta pelo ID

  var files = folder.getFiles(); // Obter os arquivos dentro da pasta

  var index = 0; // Índice para percorrer o array de nomes

  while (files.hasNext()) {
    var file = files.next();
    file.setName(nomes[index]); // Alterar o nome do arquivo
    index++;

    if (index >= nomes.length) {
      index = 0; // Reiniciar o índice se todos os nomes foram usados
    }
  }
}
