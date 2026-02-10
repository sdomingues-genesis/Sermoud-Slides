# Conectar ao novo repositorio GeSlides-PlanoTech e desconectar do atual
# Execute este script na pasta do projeto (PowerShell)

# 1) Desconectar do remote atual (se existir)
git remote remove origin 2>$null
if ($LASTEXITCODE -eq 0) { Write-Host "Remote 'origin' anterior removido." } else { Write-Host "Nenhum remote 'origin' encontrado (ok)." }

# 2) Adicionar todos os arquivos e fazer o primeiro commit (se ainda nao houver commits)
$status = git status --porcelain
if ($status -or (git rev-parse --verify HEAD 2>$null; $LASTEXITCODE -ne 0)) {
    git add .
    git commit -m "first commit"
    Write-Host "Commit 'first commit' criado."
} else {
    Write-Host "Nenhuma alteracao para commit ou ja existe commit."
}

# 3) Garantir que a branch principal e main
git branch -M main

# 4) Conectar ao novo repositorio
git remote add origin https://github.com/sanjayraynsford/GeSlides-PlanoTech.git
Write-Host "Remote 'origin' apontando para GeSlides-PlanoTech."

# 5) Enviar para o GitHub
Write-Host "Enviando para origin main..."
git push -u origin main

Write-Host "Concluido."
