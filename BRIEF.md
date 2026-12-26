# Villa Burguer em Montalvânia

A apresentação é privada. O objetivo é ajudar o cliente a escolher lanches, porções e acompanhamentos, personalizar o pedido e revisar uma mensagem no WhatsApp da Villa.

## Experiência

1. O Bravo em primeiro plano mostra o brioche, o queijo coalho e a geleia de pimenta. A composição sugere o sabor antes da leitura.
2. As miniaturas e o gesto de arrastar alternam entre Bravo, picanha na pedra e petit gâteau com sorvete. A cor da cena e os ingredientes em movimento acompanham a troca.
3. Na passagem principal, o produto escolhido se inclina e pousa no próprio cartão. Em todas as telas, a rolagem conduz a foto da abertura ao cartão. No celular, o prato selecionado ocupa a primeira posição. A preferência de redução de movimento desativa a transição.
4. A busca e as categorias levam às opções da casa. No painel de cada lanche, o cliente escolhe adicionais e vê o valor atualizado.
5. A sacola reúne os itens e permite alterar ou remover cada escolha antes de abrir a conversa.
6. A picanha na pedra e as três batatas abrem a seção de porções. O atalho no topo permite chegar a elas diretamente.
7. A história da casa acompanha dois filmes em A Villa. O site só carrega o vídeo escolhido quando o visitante abre o player. Os dois cortes estão sem áudio.

## Dados e imagens

- Os dois cardápios enviados em WebP fornecem nomes, receitas, preços, adicionais, telefone e perfil. A página usa recortes das próprias imagens como miniaturas. Os três destaques e os ingredientes flutuantes são imagens ilustrativas produzidas a partir das referências da marca.
- A foto da picanha na bandeja e a imagem do petit gâteau no cardápio orientaram os recortes ilustrativos dos novos destaques. O brownie também usa uma imagem ilustrativa gerada para o site. Os sorvetes no copo e na casquinha usam as fotos enviadas do Instagram e estão sob consulta. Antes do lançamento, confirme as porções, os acompanhamentos e a disponibilidade dos sorvetes.
- O PDF do Instagram enviado em 25 de dezembro de 2026 fornece a foto da picanha na pedra e a marca do rodapé. O cabeçalho combina a marca VB em preto e fundo transparente, adaptada do arquivo enviado, com o nome Villa Burguer.
- Os vídeos enviados da fachada e do salão foram convertidos para MP4 sem som. As capas também são recortes desses vídeos. Antes da divulgação pública, confirme a autorização para uso das imagens dos clientes.
- A ficha pública Villa Burguer em Montalvânia forneceu o horário de 19h a 23h, de quinta a domingo, e a localização no [Google Maps](https://www.google.com/maps/search/?api=1&query=Villa+Burguer+Montalv%C3%A2nia+MG&query_place_id=ChIJjUoz5GV3VwcRGozjbVxhzf0). O endereço e telefone coincidem com os anexos e o [diretório Cybo](https://halaman-kuning.cybo.com/BR/montalv%C3%A2nia/restoran).
- Itens sem valor no impresso recebem preço nulo em `app/menu.ts`. O subtotal exclui esses itens e a entrega. A Villa confirma preços, disponibilidade e entrega ou retirada pelo WhatsApp. A página não recebe pagamentos nem transmite pedidos sozinha.

## Manutenção

Use Node.js 22 ou 24 e rode `npm ci` e `npm run dev`. Para verificar os tipos, rode `npm run check`. Para publicar uma exportação estática, rode `npm run build` e use a pasta `out`.

Antes da divulgação pública, valide as imagens ilustrativas, a assinatura, os horários e os preços com os responsáveis. Confira o aviso de conceito e a configuração de indexação em `app/layout.tsx`.

## Espaço Villa Kids e avaliações

O tour de 25 segundos e as três fotos vêm do vídeo vertical fornecido para o projeto. O corte privilegia os brinquedos e retira a sequência com a pessoa no escorregador. O vídeo só carrega ao abrir o player.

Os cinco depoimentos e avatares vêm das capturas do Google fornecidas para o projeto. O texto preserva a grafia dos autores. A seção mostra notas individuais, sem inferir a média da casa. Os dados estão em `app/reviews.tsx`. Antes de divulgar o site ao público, valide com a Villa o uso das imagens e dos depoimentos.

A busca e as categorias permanecem visíveis durante a rolagem do cardápio. O botão para avaliar usa o link fornecido pela Villa em `writeReview` e preserva o identificador da ficha e a abertura do formulário de avaliação.
