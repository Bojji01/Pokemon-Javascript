let player_turn = true;
let enemy_turn = false;
let turn = 'player';
const enemy_delay = 800;

const player_hp = document.getElementById("player_hp");
const enemy_hp = document.getElementById("enemy_hp");


const sk1 = document.getElementById("sk1");
const sk2 = document.getElementById("sk2");
const sk3 = document.getElementById("sk3");
const sk4 = document.getElementById("sk4");
const skills_slot = document.getElementById("btnaction_slot");

const enemy_sk1 = 30
const enemy_sk2 = 20


const wintxt = document.getElementById("win");
const loosetxt = document.getElementById("loose");

let hp = 100;
let ehp = 100;

/* hp set up*/
function set_player_hp(value){
    hp = Math.max(0, Math.min(100, value));
    player_hp.style.setProperty("--player_hp", hp);
    player_hp.setAttribute('aria-valuenow', hp);
    if (hp == 0){
        loosetxt.classList.add('show');
    }
}

function set_enemy_hp(value){
    ehp = Math.max(0, Math.min(100, value));
    enemy_hp.style.setProperty("--enemy_hp", ehp);
    enemy_hp.setAttribute('aria-valuenow', ehp);

    if (ehp == 0){
        showwin();
    }
}


/* skill set up*/
function attachskill(btn){
    btn.addEventListener("click", function(){
        const dmg = Number(btn.dataset.dmg) || 0;
        set_enemy_hp(ehp - dmg);
        console.log(ehp);
        switch_to_enemy_turn();
    });
}
/* turn set up*/
function switch_to_enemy_turn(){
    turn = 'enemy';
    disable_skills(true);
    random_enemy_attack();
    console.log('enemy turn');
    switch_to_player_turn();
}

function switch_to_player_turn(){
    player_turn = true;
    enemy_turn = false;
    disable_skills(false);
}

function disable_skills(locked){
    skills_slot.querySelectorAll('button').forEach(btn =>(btn.disabled = locked));
}

if (enemy_turn == true){
    console.log('ok');
}

function random_enemy_attack(){
    var enemy_random_sk = Math.random() < 0.5 ? enemy_sk1 : enemy_sk2;
    let dmg = Number(enemy_random_sk) || 0;
    console.log(dmg);
    set_player_hp(hp - dmg);
}

function showwin(){
    wintxt.classList.add('show');
}


attachskill(sk1);
attachskill(sk2);
attachskill(sk3);
attachskill(sk4);

set_enemy_hp(100);