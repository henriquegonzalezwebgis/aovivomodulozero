# WebGIS - Fazenda Rio Grande/PR

Sistema de Informação Geográfica Web desenvolvido com Leaflet para análise da expansão urbana de Fazenda Rio Grande/PR entre 2003 e 2023.

## 🗺️ Características

### Mapas de Fundo
- **OpenStreetMap**: Mapa base padrão com informações detalhadas
- **Satélite**: Imagens de satélite de alta resolução (Esri World Imagery)
- **Topográfico**: Mapa topográfico com curvas de nível (OpenTopoMap)

### Camadas de Dados
- **Município**: Limite administrativo de Fazenda Rio Grande/PR
- **Área Urbana 2003**: Delimitação da área urbana em 2003
- **Área Urbana 2023**: Delimitação da área urbana em 2023

### Funcionalidades
- ✅ Controle interativo de camadas
- ✅ Troca de mapas de fundo
- ✅ Popups informativos com dados das feições
- ✅ Modo tela cheia
- ✅ Controle de coordenadas em tempo real
- ✅ Interface responsiva
- ✅ Design moderno e intuitivo

## 🚀 Como Executar

### 🌐 **Acesso Online (Recomendado)**
O WebGIS está disponível online através do GitHub Pages:
**🔗 [https://henriquegonzalezwebgis.github.io/aovivomodulozero](https://henriquegonzalezwebgis.github.io/aovivomodulozero)**

### 💻 **Execução Local**

#### Pré-requisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Servidor web local (para evitar problemas de CORS)

#### Instalação

1. **Clone o repositório**
   ```bash
   git clone https://github.com/henriquegonzalezwebgis/aovivomodulozero.git
   cd aovivomodulozero
   ```

2. **Inicie um servidor web local**
   
   **Opção 1: Python**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```

   **Opção 2: Node.js**
   ```bash
   npx http-server -p 8000
   ```

   **Opção 3: PHP**
   ```bash
   php -S localhost:8000
   ```

3. **Acesse no navegador**
   ```
   http://localhost:8000
   ```

## 📁 Estrutura do Projeto

```
webgis/
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js           # Lógica JavaScript
├── README.md           # Documentação
└── geojson/            # Dados GeoJSON
    ├── municipio_fazenda_rio_grande_pr.geojson
    ├── area_urbana_2003.geojson
    └── area_urbana_2023.geojson
```

## 🛠️ Tecnologias Utilizadas

- **Leaflet.js**: Biblioteca JavaScript para mapas interativos
- **HTML5/CSS3**: Estrutura e estilização
- **JavaScript ES6+**: Lógica da aplicação
- **Font Awesome**: Ícones
- **GeoJSON**: Formato de dados geográficos

## 🎨 Interface

### Layout
- **Header**: Título e descrição do projeto
- **Sidebar**: Controles de camadas e mapas de fundo
- **Mapa**: Área principal com o mapa interativo
- **Footer**: Links úteis e informações

### Controles
- **Mapas de Fundo**: Radio buttons para trocar entre OpenStreetMap, Satélite e Topográfico
- **Camadas**: Checkboxes para ativar/desativar camadas de dados
- **Tela Cheia**: Botão para expandir o mapa
- **Centralizar**: Botão para resetar a visualização

## 📊 Dados

### Fontes dos Dados
- **Limite Municipal**: IBGE
- **Áreas Urbanas**: Análise de imagens de satélite e dados oficiais

### Formato
Todos os dados estão em formato GeoJSON, compatível com a maioria dos sistemas GIS.

## 🔧 Personalização

### Adicionar Novas Camadas
1. Adicione o arquivo GeoJSON na pasta `geojson/`
2. Modifique o método `loadGeoJSONLayers()` em `script.js`
3. Adicione o controle na interface HTML

### Alterar Estilos
- Modifique as cores e estilos no arquivo `styles.css`
- Ajuste os estilos das camadas no método `getDefaultStyle()` em `script.js`

### Adicionar Novos Mapas de Fundo
1. Adicione a nova camada no método `loadBasemaps()` em `script.js`
2. Inclua o controle na interface HTML

## 🌐 Compatibilidade

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers

## 📱 Responsividade

O WebGIS é totalmente responsivo e funciona em:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (< 768px)

## 🔍 Funcionalidades Avançadas

### Popups Informativos
- Clique em qualquer feição para ver informações detalhadas
- Exibe propriedades do GeoJSON
- Cálculo aproximado de área

### Interatividade
- Hover effects nas camadas
- Zoom e pan suaves
- Controle de coordenadas em tempo real

### Performance
- Carregamento assíncrono de dados
- Otimização de renderização
- Cache de tiles

## 🐛 Solução de Problemas

### Erro de CORS
- Certifique-se de estar usando um servidor web local
- Não abra o arquivo HTML diretamente no navegador

### Dados não carregam
- Verifique se os arquivos GeoJSON estão na pasta correta
- Confirme se o formato dos dados está correto
- Verifique o console do navegador para erros

### Mapa não aparece
- Verifique a conexão com a internet
- Confirme se as bibliotecas Leaflet estão carregando
- Verifique se o elemento `#map` existe no HTML

## 📈 Próximas Melhorias

- [ ] Adicionar legendas dinâmicas
- [ ] Implementar busca de endereços
- [ ] Adicionar ferramentas de medição
- [ ] Exportar dados em diferentes formatos
- [ ] Integração com APIs de dados públicos
- [ ] Análise temporal de mudanças
- [ ] Relatórios automáticos

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 👥 Contribuição

Contribuições são bem-vindas! Por favor:
1. Faça um fork do projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📞 Suporte

Para dúvidas ou problemas:
- Abra uma issue no repositório
- Entre em contato através do email: [seu-email@exemplo.com]

---

**Desenvolvido com ❤️ para análise geográfica e planejamento urbano** 