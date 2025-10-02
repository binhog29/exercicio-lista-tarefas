$(document).ready(function() {

    $('form').on('submit', function(e) {
        e.preventDefault();

        const nomeDaTarefa = $('#nome-tarefa').val();

        if (nomeDaTarefa.trim() !== '') {
            const novoItem = $('<li></li>');
            novoItem.text(nomeDaTarefa);
            $('#lista-tarefas').append(novoItem);
            $('#nome-tarefa').val('');
        }
    });

    $('#lista-tarefas').on('click', 'li', function() {
        $(this).toggleClass('concluida');
    });

});
