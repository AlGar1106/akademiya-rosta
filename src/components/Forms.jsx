import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';

export function useDemoForm(initial, validate) {
 const [values,setValues] = useState(initial);
 const [errors,setErrors] = useState({});
 const [status,setStatus] = useState('idle');
 const [result,setResult] = useState(null);
 const fields = useRef({}); const timer = useRef(null); const locked = useRef(false);
 useEffect(()=>()=>clearTimeout(timer.current),[]);
 function change(e){const {name,type,value,checked}=e.target;setValues(previous=>({...previous,[name]:type==='checkbox'?checked:value}));setErrors(previous=>({...previous,[name]:undefined}));}
 function submit(e){
  e.preventDefault();if(locked.current)return;
  const nativeValid=e.currentTarget.checkValidity();
  const found=validate(values);setErrors(found);
  if(Object.keys(found).length){fields.current[Object.keys(found)[0]]?.focus();return;}
  if(!nativeValid){e.currentTarget.reportValidity();return;}
  locked.current=true;setStatus('submitting');
  const snapshot=Object.fromEntries(Object.entries(values).map(([k,v])=>[k,typeof v==='string'?v.trim():v]));
  timer.current=setTimeout(()=>{setResult({...snapshot,number:'AR-'+Date.now().toString().slice(-7)});setStatus('success');locked.current=false;},700);
 }
 function reset(){if(locked.current)return;setValues({...initial});setErrors({});setResult(null);setStatus('idle');}
 function bind(name){return {id:name,name,value:values[name],onChange:change,ref:node=>{fields.current[name]=node;},'aria-invalid':Boolean(errors[name]),'aria-describedby':errors[name]?name+'-error':undefined};}
 return {values,errors,status,result,change,submit,reset,bind,fields};
}
export function Field({name,label,error,children,hint,wide=false}){return <div className={'form-field'+(wide?' wide':'')}><label htmlFor={name}>{label}</label>{children}{hint&&<p className="field-hint">{hint}</p>}{error&&<p className="field-error" id={name+'-error'}>{error}</p>}</div>;}
export function Consent({form}){return <div className="consent wide"><label><input id="consent" type="checkbox" name="consent" checked={form.values.consent} onChange={form.change} ref={node=>{form.fields.current.consent=node;}} aria-invalid={Boolean(form.errors.consent)} aria-describedby={form.errors.consent?'consent-error':undefined} required/><span>Я согласен на обработку указанных данных для демонстрации заявки *</span></label>{form.errors.consent&&<p className="field-error" id="consent-error">{form.errors.consent}</p>}<p className="field-hint">В учебной версии данные остаются только на открытой странице и не сохраняются после её перезагрузки.</p></div>;}
export function Success({form,title,rows}){
 const heading=useRef(null);useEffect(()=>{heading.current?.focus();},[]);
 return <section className="success-panel" aria-labelledby="result-heading"><span className="success-icon"><Icon name="check" size={32}/></span><p className="eyebrow">ДЕМОНСТРАЦИЯ УСПЕШНОЙ ОТПРАВКИ</p><h2 id="result-heading" tabIndex={-1} ref={heading}>{title}</h2><p>Заявка {form.result.number}</p><dl>{rows.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value||'Не указано'}</dd></div>)}</dl><p className="demo-note">Это учебное подтверждение. Заявка не поступила в центр. Для реальной записи позвоните по телефону, указанному на сайте.</p><button className="button primary" onClick={form.reset}>Заполнить ещё раз</button></section>;
}
